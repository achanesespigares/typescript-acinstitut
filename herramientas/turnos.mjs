// turnos.mjs · En qué orden pasa cada cosa cuando un programa espera. Escribe datos/turnos/<programa>.json, que es lo que enseña widgets/turnos.mjs.
//   node herramientas/turnos.mjs            node herramientas/turnos.mjs --comprobar
//
// El programa se ejecuta de verdad en Node, en una copia con sondas:
//   · antes de cada instrucción se apunta la línea, y en cada await, cuándo se suelta y cuándo se vuelve;
//   · queueMicrotask y then apuntan cuándo se pone algo en la cola y cuándo le toca. El orden de las microtareas es el de Node.
// Solo el reloj es de mentira, para que no dependa de lo rápido que vaya el ordenador: setTimeout y Date.now usan un reloj propio
// que salta al siguiente aviso cuando no queda nada que hacer. Al final se ejecuta el programa original, con el reloj de verdad, y tiene que escribir lo mismo.
import { API } from "typescript/sync";
import { SyntaxKind as K } from "typescript/ast";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), SAL = join(RAIZ, "datos/turnos"), comprobar = process.argv.includes("--comprobar");
const PROGRAMAS = ["16-esperar-2", "16-esperar-3", "16-esperar-4", "16-esperar-5", "17-bucle-1", "17-bucle-2", "17-bucle-3", "17-bucle-4"];
const hijos = n => { const h = []; n.forEachChild(c => { h.push(c); }); return h; };

function sondas(texto) {
  const dir = mkdtempSync(join(tmpdir(), "turnos-")), f = join(dir, "p.ts"); writeFileSync(f, texto);
  const api = new API({ cwd: dir }), sf = api.createProgram([f], { target: 11, module: 199 }).getSourceFile(f), pone = [], linea = p => texto.slice(0, p).split("\n").length; let n = 0;
  const ve = x => {
    if (x.statements && (x.kind === K.Block || x.kind === K.SourceFile)) for (const s of x.statements) if (![K.TypeAliasDeclaration, K.FunctionDeclaration].includes(s.kind)) pone.push([s.getStart(sf), `__s.p(${linea(s.getStart(sf))});`, 1]);
    if (x.kind === K.AwaitExpression) { const k = ++n, l = linea(x.getStart(sf)); pone.push([x.getStart(sf), `__s.b(${k}, `, 2], [x.expression.getStart(sf), `__s.a(${k}, ${l}, `, 3], [x.end, "))", 0]); }
    for (const c of hijos(x)) ve(c);
  };
  ve(sf); api.close(); rmSync(dir, { recursive: true });
  return pone.sort((a, b) => b[0] - a[0] || b[2] - a[2]).reduce((t, [p, s]) => t.slice(0, p) + s + t.slice(p), texto);
}

const CABECERA = `import { inspect as __i } from "node:util";
const __s: any = (() => {
  let t = 0, l = 0, turno: any = { tipo: "programa", id: 0 }, n = 0; const X: any[] = [], tareas: any[] = [], pend = new Map<any, any[]>(), P = Promise.prototype as any, then0 = P.then, inm = setImmediate, qm = queueMicrotask, log = console.log;
  const ap = (e: string, m = {}) => X.push({ e, t, l, turno: { ...turno }, ...m });
  const corre = (tipo: string, id: number, f: any, args: any[]) => { const antes = turno; turno = { tipo, id }; ap("entra", { id }); try { return f(...args); } finally { ap("sale", { id }); turno = antes; } };
  (globalThis as any).setTimeout = (f: any, ms = 0) => { const id = ++n; ap("encola", { cola: "tareas", id, vence: t + ms }); tareas.push({ id, vence: t + ms, f }); return id; };
  (globalThis as any).queueMicrotask = (f: any) => { const id = ++n; ap("encola", { cola: "micro", id }); qm(() => corre("micro", id, f, [])); };
  P.then = function (f: any, g: any) {
    if (typeof f !== "function" || /native code/.test(f.toString())) return then0.call(this, f, g);
    const id = ++n, listo = !__i(this).includes("<pending>"); const pon = () => ap("encola", { cola: "micro", id });
    if (listo) pon(); else pend.set(this, [...(pend.get(this) || []), pon]);
    const q = then0.call(this, (v: any) => { try { return corre("micro", id, f, [v]); } finally { (pend.get(q) || []).forEach((h: any) => h()); } }, g); return q;
  };
  let mira = -1; Date.now = () => { if (mira === X.length) t += 1; mira = X.length; return t; };          // cada vez que se vuelve a mirar el reloj, ha pasado 1 ms
  console.log = (...a: any[]) => ap("escribe", { x: a.map(x => typeof x === "string" ? x : __i(x)).join(" ") });
  // Cuando el programa y todas las microtareas han acabado, la tarea que antes venza
  const sigue = () => { if (!tareas.length) { log(JSON.stringify(X)); return; } tareas.sort((a, b) => a.vence - b.vence || a.id - b.id); const x = tareas.shift(); t = Math.max(t, x.vence); corre("tarea", x.id, x.f, []); inm(sigue); };
  inm(sigue);
  const ids = new Map<number, number>();
  return { p: (x: number) => { l = x; ap("linea"); }, a: (k: number, x: number, v: any) => { l = x; const id = ++n, listo = !__i(v).includes("<pending>"); ids.set(k, id); ap("suelta", { id, listo }); if (listo) ap("encola", { cola: "micro", id, sigue: true }); return v; }, b: (k: number, v: any) => { turno = { tipo: "micro", id: ids.get(k) }; ap("vuelve", { id: ids.get(k) }); return v; } };
})();
`;

function resume(X, texto) {
  // De la lista de apuntes a los pasos que se enseñan: uno por línea ejecutada y uno por cada tarea a la que le toca
  const lineas = texto.split("\n"), pasos = [], barras = [], salida = []; let micro = [], tareas = [];
  const codigo = l => lineas[l - 1].trim(), cosas = new Map();
  const paso = (x, m = {}) => pasos.push({ l: x.l, t: x.t, turno: x.turno.tipo === "programa" ? null : { tipo: x.turno.tipo, id: x.turno.id }, micro: [...micro], tareas: [...tareas], sal: salida.length, ...m });
  for (const [i, x] of X.entries()) {
    if (x.e === "linea") paso(x);
    if (x.e === "encola") { cosas.set(x.id, { id: x.id, l: x.l, sigue: !!x.sigue }); if (x.cola === "micro") micro.push(x.id); else { tareas.push(x.id); tareas.sort((a, b) => barras.find(z => z.id === a)?.vence - barras.find(z => z.id === b)?.vence || a - b); barras.push({ id: x.id, l: x.l, desde: x.t, vence: x.vence, hasta: null }); } }
    if (x.e === "entra") { micro = micro.filter(z => z !== x.id); tareas = tareas.filter(z => z !== x.id); const b = barras.find(z => z.id === x.id); if (b) b.hasta = x.t; const sig = X[i + 1]; if (!sig || sig.e !== "linea") paso({ ...x, l: 0 }, { llega: x.id }); continue; }
    if (x.e === "vuelve") micro = micro.filter(z => z !== x.id);
    if (x.e === "escribe") { salida.push({ t: x.t, x: x.x }); }
    const u = pasos.at(-1); if (u && ["encola", "suelta", "escribe"].includes(x.e)) { u.micro = [...micro]; u.tareas = [...tareas]; u.sal = salida.length; if (x.e === "suelta") u.suelta = true; }
    if (u && x.e === "sale" && x.t > u.t) u.hasta = x.t;
  }
  tareas = []; const fin = X.at(-1).t; pasos.push({ fin: true, l: 0, t: fin, turno: null, micro: [], tareas: [], sal: salida.length });
  return { pasos, barras, cosas: [...cosas.values()], salida, fin };
}

mkdirSync(SAL, { recursive: true }); let mal = 0;
for (const nombre of PROGRAMAS) {
  const f = join(RAIZ, "programas", nombre + ".ts"), texto = readFileSync(f, "utf8"), dir = mkdtempSync(join(tmpdir(), "turnos-")), g = join(dir, "p.ts");
  writeFileSync(g, CABECERA + sondas(texto)); const corre = p => { const r = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", p], { encoding: "utf8", timeout: 20000 }); if (r.status !== 0) throw new Error(nombre + "\n" + r.stderr); return r.stdout.trimEnd(); };
  const D = resume(JSON.parse(corre(g).split("\n").pop()), texto); rmSync(dir, { recursive: true });
  const real = corre(f); if (real !== D.salida.map(s => s.x).join("\n")) throw new Error(`${nombre}: con el reloj de verdad escribe otra cosa\n${real}`);
  const sal = join(SAL, nombre + ".json"), nuevo = JSON.stringify({ programa: nombre + ".ts", node: process.version, codigo: texto.replace(/\n$/, "").split("\n"), ...D }) + "\n";
  if (comprobar) { const ok = existsSync(sal) && readFileSync(sal, "utf8") === nuevo; if (!ok) mal++; console.log(ok ? "bien" : "DISTINTO", nombre); }
  else { writeFileSync(sal, nuevo); console.log("escrito", nombre, "·", D.pasos.length, "pasos ·", D.fin, "ms"); }
}
process.exit(mal ? 1 : 0);
