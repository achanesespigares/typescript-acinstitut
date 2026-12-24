// leer.mjs · Le pregunta al compilador de TypeScript qué sabe de cada variable en cada línea, y ejecuta el programa para ver qué valor tuvo de verdad.
// Escribe datos/lecturas/<programa>.json, que es lo único que enseñan los visualizadores.
//   node herramientas/leer.mjs [programa…]            (sin nombres, todos)
//   node herramientas/leer.mjs --comprobar            (no escribe: avisa si algo ha cambiado)
//
// Cómo lo hace. Antes de cada instrucción se añade una sonda, en una copia:
//   · para leer:     void precio;            y se pide a la API del compilador (typescript/sync) el tipo de `precio` justo ahí
//   · para ejecutar: __p(3, { precio });     y Node apunta por dónde pasa y con qué valores
import { API } from "typescript/sync";
import { SyntaxKind as K } from "typescript/ast";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, readdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), SAL = join(RAIZ, "datos/lecturas");
const VERSION = createRequire(import.meta.url)("typescript/package.json").version;
const OPCIONES = { strict: true, noEmit: true, target: 11, module: 199, lib: ["lib.es2024.d.ts", "lib.dom.d.ts"], types: [] };
const args = process.argv.slice(2), comprobar = args.includes("--comprobar"), pedidos = args.filter(a => !a.startsWith("--"));

function abre(texto) {                                                        // el compilador, con un solo archivo
  const dir = mkdtempSync(join(tmpdir(), "leer-")), f = join(dir, "p.ts"); writeFileSync(f, texto);
  const api = new API({ cwd: dir }), program = api.createProgram([f], OPCIONES);
  return { f, program, sf: program.getSourceFile(f), checker: program.getProject().checker, cierra() { api.close(); rmSync(dir, { recursive: true }); } };
}
const hijos = n => { const h = []; n.forEachChild(c => { h.push(c); }); return h; };
const lineaDe = (t, pos) => t.slice(0, pos).split("\n").length;
const FUNCIONES = new Set([K.FunctionDeclaration, K.ArrowFunction, K.FunctionExpression, K.MethodDeclaration]);

// De un nombre de tipo («Talla») a lo que se escribió en su `type`
function formas(sf) {
  const alias = new Map(sf.statements.filter(s => s.kind === K.TypeAliasDeclaration).map(s => [s.name.text, s.type]));
  return t => t && t.kind === K.TypeReference && alias.has(t.typeName.text) ? alias.get(t.typeName.text) : t;
}

// Los sitios donde cabe una sonda: delante de cada instrucción, con las variables que ya existen ahí
function sitios(sf, texto) {
  const res = [];
  // Una variable y, si su tipo es un objeto escrito ahí mismo, también sus campos con varias posibilidades: caja y caja.dulce
  const forma = formas(sf);
  const conCampos = d => [{ nombre: d.name.text, nodo: d }, ...(forma(d.type)?.kind === K.TypeLiteral ? forma(d.type).members.filter(m => m.type && (m.type.kind === K.UnionType || (m.questionToken || m.postfixToken))).map(m => ({ nombre: d.name.text + "." + m.name.text, nodo: m })) : [])];
  const declara = (n, vars) => {
    if (n.kind === K.VariableStatement) for (const d of n.declarationList.declarations) if (d.name.kind === K.Identifier) vars.push(...conCampos(d));
  };
  const bloque = (insts, vars, fun) => { let mias = [...vars]; for (const s of insts) { const pos = s.getStart(sf); res.push({ pos, linea: lineaDe(texto, pos), fun, vars: [...mias] }); dentro(s, mias, fun); declara(s, mias); } };
  const dentro = (n, vars, fun) => {
    if (n.kind === K.Block) return bloque(n.statements, vars, fun);
    if (FUNCIONES.has(n.kind)) { const v = [...vars, ...n.parameters.filter(p => p.name.kind === K.Identifier).flatMap(conCampos)]; const fn = n.name ? n.name.text : "función sin nombre"; if (n.body) dentro(n.body, v, fn);
      const ult = n.body && n.body.kind === K.Block && [...n.body.statements].at(-1);              // si acaba en un switch, también lo que queda al salir de él
      if (ult && ult.kind === K.SwitchStatement) res.push({ pos: n.body.end - 1, linea: lineaDe(texto, n.body.end - 1), fun: fn, vars: v });
      return; }
    if (n.kind === K.ForOfStatement) { const v = [...vars]; for (const d of n.initializer.declarations || []) v.push({ nombre: d.name.text, nodo: d }); return dentro(n.statement, v, fun); }
    if (n.kind === K.ForStatement && n.initializer && n.initializer.declarations) { const v = [...vars]; for (const d of n.initializer.declarations) v.push({ nombre: d.name.text, nodo: d }); return dentro(n.statement, v, fun); }
    if (n.kind === K.CaseClause || n.kind === K.DefaultClause) return bloque(n.statements, vars, fun);
    if (n.kind === K.CatchClause) return dentro(n.block, n.variableDeclaration ? [...vars, { nombre: n.variableDeclaration.name.text, nodo: n.variableDeclaration }] : vars, fun);
    for (const c of hijos(n)) dentro(c, vars, fun);
  };
  bloque(sf.statements, [], "");
  const alFinal = []; for (const s of sf.statements) declara(s, alFinal);          // al acabar: linea 0
  res.push({ pos: texto.length, linea: 0, fun: "", vars: alFinal });
  return res;
}
const inserta = (texto, ss, f) => [...ss].sort((a, b) => b.pos - a.pos).reduce((t, s) => t.slice(0, s.pos) + f(s) + t.slice(s.pos), texto);
const trozos = (tipo, checker) => {                                           // «string | null» → ["string", "null"], con boolean entero
  let xs = tipo.isUnionType() ? tipo.getTypes().map(t => checker.typeToString(t)) : [checker.typeToString(tipo)];
  if (xs.includes("true") && xs.includes("false")) xs = [...xs.filter(x => x !== "true" && x !== "false"), "boolean"];
  return xs;
};

function lee(texto) {
  const a = abre(texto), diag = a.program.getSemanticDiagnostics(a.f).map(d => {
    const cadena = m => [m.text, ...(m.messageChain || []).flatMap(cadena)];
    return { codigo: d.code, linea: lineaDe(texto, d.pos), desde: d.pos - texto.lastIndexOf("\n", d.pos - 1) - 1, largo: d.end - d.pos, mensaje: cadena(d) };
  });
  const ss = sitios(a.sf, texto);
  // Las opciones de cada variable, en el orden en que están escritas en su tipo
  const orden = new Map(), forma = formas(a.sf), faltan = xs => [...xs.filter(x => x !== "null" && x !== "undefined"), ...xs.filter(x => x === "null" || x === "undefined")];
  for (const s of ss) for (const v of s.vars) if (!orden.has(v.nodo)) {
    const t = forma(v.nodo.type);
    orden.set(v.nodo, t && t.kind === K.UnionType ? t.types.map(x => texto.slice(x.getStart(a.sf), x.end)) : faltan(trozos(a.checker.getTypeAtLocation(v.nodo.name), a.checker)));
  }
  const fichas = ss.map(s => ({ linea: s.linea, fun: s.fun, vars: s.vars.map(v => ({ nombre: v.nombre, opciones: orden.get(v.nodo) })) }));
  a.cierra();

  // La copia con sondas, y la pregunta de verdad: qué tipo tiene cada nombre en ese punto
  const b = abre(inserta(texto, ss, s => s.vars.map(v => `void ${v.nombre};`).join(""))), sondas = [];
  const busca = n => { if (n.kind === K.VoidExpression && (n.expression.kind === K.Identifier || n.expression.kind === K.PropertyAccessExpression)) sondas.push(n.expression); for (const c of hijos(n)) busca(c); };
  busca(b.sf); let k = 0;
  for (const f of fichas) for (const v of f.vars) {
    const n = sondas[k++]; if (n.getText(b.sf) !== v.nombre) throw new Error(`la sonda ${k} es de ${n.getText(b.sf)}, no de ${v.nombre}`);
    const t = b.checker.getTypeAtLocation(n); v.tipo = b.checker.typeToString(t); v.quedan = t.isUnionType() ? trozos(t, b.checker) : v.tipo === "never" ? [] : [v.tipo];
  }
  b.cierra();
  return { diag, fichas, ss };
}

function ejecuta(texto, ss) {
  const dir = mkdtempSync(join(tmpdir(), "leer-")), f = join(dir, "p.ts");
  const cab = `import { inspect as __i } from "node:util"; const __x: any[] = []; const __q = (v: any) => v === null ? "null" : v === undefined ? "undefined" : Array.isArray(v) ? "lista" : v instanceof Error ? "error" : typeof v;
const __p = (l: number, d: any) => { __x.push({ linea: l, vars: Object.fromEntries(Object.entries(d).map(([k, v]) => [k, { valor: (typeof v === "function" ? "una función" : v instanceof Error ? v.name + ": " + v.message : __i(v, { breakLength: Infinity, compact: 9 })).replace(/'([^'"]*)'/g, '"$1"').replace(/^\\[ (.*) \\]$/s, "[$1]"), clase: __q(v), ...(v && typeof v === "object" && typeof v.tipo === "string" ? { etiqueta: v.tipo } : {}) }])) }); };
const __l = console.log; console.log = (...a: any[]) => { __x.push({ escribe: a.map(x => typeof x === "string" ? x : __i(x)).join(" ") }); };
process.on("exit", () => __l(JSON.stringify(__x))); process.on("uncaughtException", e => { __x.push({ error: e.name + ": " + e.message }); process.exit(0); });
`;
  writeFileSync(f, cab + inserta(texto, ss, s => `__p(${s.linea}, { ${s.vars.map(v => `"${v.nombre}": ${v.nombre}`).join(", ")} });`));
  const r = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", f], { encoding: "utf8", timeout: 20000 }); rmSync(dir, { recursive: true });
  if (r.status !== 0) throw new Error(r.stderr);
  return JSON.parse(r.stdout.trim().split("\n").pop());
}

let mal = 0;
for (const f of readdirSync(join(RAIZ, "programas")).filter(f => f.endsWith(".ts") && !/^(16-esperar-[2-5]|17-|21-)/.test(f)).sort()) {          // los que esperan los lee turnos.mjs
  const nombre = f.slice(0, -3); if (pedidos.length && !pedidos.includes(nombre)) continue;
  const texto = readFileSync(join(RAIZ, "programas", f), "utf8"), { diag, fichas, ss } = lee(texto);
  const D = { programa: f, typescript: VERSION, node: process.version, codigo: texto.replace(/\n$/, "").split("\n"), errores: diag, lectura: fichas, ejecucion: ejecuta(texto, ss) };
  const sal = join(SAL, nombre + ".json"), nuevo = JSON.stringify(D) + "\n";
  if (comprobar) { const ok = existsSync(sal) && readFileSync(sal, "utf8") === nuevo; if (!ok) mal++; console.log(ok ? "bien" : "DISTINTA", nombre); }
  else { writeFileSync(sal, nuevo); console.log("escrita", nombre, `· ${fichas.length} sitios · ${diag.length} errores`); }
}
process.exit(mal ? 1 : 0);
