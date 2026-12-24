// calcula.mjs · Le pregunta al compilador de TypeScript cómo sale cada tipo que se calcula, pieza a pieza.
// Escribe datos/calculos/<nombre>.json, que es lo único que enseña widgets/maquina.mjs.
//   node herramientas/calcula.mjs               node herramientas/calcula.mjs --comprobar   (no escribe: avisa si algo ha cambiado)
//
// Cuatro maneras de trocear un cálculo. El resultado de cada trozo y el de todo junto se preguntan por separado:
//   llamadas  cada llamada a una función con huecos: qué hay en T y qué devuelve
//   union     cada tipo de una unión pasa por un tipo condicional
//   objeto    cada campo de un objeto pasa por la regla
//   pasos     unas cuantas expresiones, una detrás de otra
import { API } from "typescript/sync";
import { SyntaxKind as K } from "typescript/ast";
import { readFileSync, writeFileSync, mkdtempSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const CALCULOS = [
  { sal: "10-genericos-2", modo: "llamadas", regla: "primero" },
  { sal: "10-genericos-3", modo: "llamadas", regla: "cambia" },
  { sal: "10-genericos-4", modo: "llamadas", regla: "mejores" },
  { sal: "11-derivados-1", modo: "objeto", fuente: "Alumno", aplica: "Partial<$>", regla: "Cambio" },
  { sal: "11-derivados-2", modo: "objeto", fuente: "Alumno", aplica: 'Omit<$, "correo">', regla: "Publico" },
  { sal: "11-derivados-3", modo: "pasos", regla: "Alumno", pasos: ["keyof Alumno", 'Alumno["nota"]', "Alumno[keyof Alumno]"] },
  { sal: "11-derivados-4", modo: "pasos", regla: "Talla", pasos: ["typeof TALLAS", "(typeof TALLAS)[0]", "(typeof TALLAS)[number]"] },
  { sal: "11-derivados-5", modo: "llamadas", regla: "dame" },
  { sal: "12-condicionales-1", modo: "union", piezas: ["string", "number", "null", "undefined"], aplica: "SinNada<$>", regla: "SinNada" },
  { sal: "12-condicionales-2", modo: "union", piezas: ["Entra", "Escribe", "Foto", "Sale"], aplica: "Solo<$, { texto: string }>", regla: "Solo", cambia: { U: "{ texto: string }" } },
  { sal: "12-condicionales-3", modo: "union", piezas: ["string[]", "number[][]", "boolean"], aplica: "Dentro<$>", regla: "Dentro", suelto: true },
  { sal: "12-condicionales-4", modo: "union", piezas: ["string", "number"], aplica: "Lista<$>", regla: "Lista" },
  { sal: "13-mapeados-1", modo: "objeto", fuente: "Alumno", aplica: "Opcional<$>", regla: "Opcional" },
  { sal: "13-mapeados-2", modo: "objeto", fuente: "Alumno", aplica: "Formulario<$>", regla: "Formulario" },
  { sal: "13-mapeados-3", modo: "objeto", fuente: "Alumno", aplica: "Avisos<$>", regla: "Avisos" },
  { sal: "13-mapeados-4", modo: "objeto", fuente: "Partida", aplica: "SoloDatos<$>", regla: "SoloDatos" },
];

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), SAL = join(RAIZ, "datos/calculos"), comprobar = process.argv.includes("--comprobar");
const VERSION = createRequire(import.meta.url)("typescript/package.json").version;
const OPCIONES = { strict: true, noEmit: true, target: 11, module: 199, lib: ["lib.es2024.d.ts", "lib.dom.d.ts"], types: [] };
const ENTERO = 1 | 8388608;                                                 // sin recortar, y abriendo los tipos con nombre
const hijos = n => { const h = []; n.forEachChild(c => { h.push(c); }); return h; };
function abre(texto) {
  const dir = mkdtempSync(join(tmpdir(), "calcula-")), f = join(dir, "p.ts"); writeFileSync(f, texto);
  const api = new API({ cwd: dir }), program = api.createProgram([f], OPCIONES);
  return { f, program, sf: program.getSourceFile(f), checker: program.getProject().checker, cierra() { api.close(); rmSync(dir, { recursive: true }); } };
}
// Pregunta al compilador por una lista de expresiones de tipo, añadidas al final del programa
function pregunta(texto, exprs) {
  const a = abre(texto + "\ntype __Ver<T> = T extends object ? { [K in keyof T]: T[K] } : T;\n" + exprs.map((e, i) => `type __p${i} = ${e};`).join("\n") + "\n");
  const res = []; for (const s of a.sf.statements) if (s.kind === K.TypeAliasDeclaration && /^__p\d+$/.test(s.name.text)) res.push(a.checker.typeToString(a.checker.getTypeAtLocation(s.name), undefined, ENTERO));
  a.cierra(); return res;
}
const campo = t => t === "{}" ? "" : t.replace(/^\{ /, "").replace(/;? \}$/, "");

function calcula(C, texto) {
  const a = abre(texto), decl = a.sf.statements.find(s => s.name && s.name.text === C.regla);
  const errores = a.program.getSemanticDiagnostics(a.f).map(d => ({ codigo: d.code, desde: d.pos, hasta: d.end, mensaje: [d.text, ...(d.messageChain || []).map(m => m.text)] }));
  const ini = decl.getStart(a.sf), corta = n => texto.slice(n.getStart(a.sf), n.end), D = { regla: texto.slice(ini, decl.kind === K.FunctionDeclaration ? decl.body.pos : decl.end) };
  if (C.modo === "llamadas") {
    // Para ver los huecos: una copia en la que la función devuelve [T, K], y se mira qué tipo tiene cada llamada
    const huecos = decl.typeParameters.map(p => p.name.text), t = decl.type, llamadas = [];
    const busca = (n, sf, r) => { if (n.kind === K.CallExpression && n.expression.kind === K.Identifier && n.expression.text === C.regla) r.push(n); for (const c of hijos(n)) busca(c, sf, r); return r; };
    busca(a.sf, a.sf, llamadas);
    const copia = texto.slice(0, t.getStart(a.sf)) + `[${huecos.map(h => `{ hueco: ${h} }`).join(", ")}]` + texto.slice(t.end), b = abre(copia), otras = busca(b.sf, b.sf, []);
    D.piezas = llamadas.map((n, i) => {
      const e = errores.find(e => e.desde >= n.pos && e.hasta <= n.end), tt = b.checker.getTypeAtLocation(otras[i]), args = b.checker.getTypeArguments(tt);
      return { entra: corta(n), huecos: e ? [] : huecos.map((h, j) => [h, b.checker.typeToString(args[j], undefined, ENTERO).replace(/^\{ hueco: (.*?);? \}$/s, "$1")]), sale: e ? null : a.checker.typeToString(a.checker.getTypeAtLocation(n), undefined, ENTERO), ...(e ? { error: { codigo: e.codigo, mensaje: e.mensaje } } : {}) };
    });
    b.cierra();
  }
  if (C.modo === "pasos") D.piezas = pregunta(texto, C.pasos.map(p => p.startsWith("keyof") ? `__Ver<${p}>` : p)).map((sale, i) => ({ entra: C.pasos[i], sale }));
  if (C.modo === "union") {
    const c = decl.type, en = n => [n.getStart(a.sf) - ini, n.end - ini]; if (c.kind !== K.ConditionalType) throw new Error(C.regla + " no es un tipo condicional");
    D.ramas = { si: en(c.trueType), no: en(c.falseType) };
    let cabe = corta(c.extendsType); for (const [k, v] of Object.entries(C.cambia || {})) cabe = cabe.replace(new RegExp(`\\b${k}\\b`), v);
    const infiere = [...cabe.matchAll(/infer (\w+)/g)].map(m => m[1]), n = C.piezas.length;
    const r = pregunta(texto, [...C.piezas.map(p => `[${p}] extends [${cabe}] ? "sí" : "no"`), ...C.piezas.map(p => C.aplica.replace("$", p)), ...C.piezas.map(p => infiere.length ? `[${p}] extends [${cabe}] ? ${infiere[0]} : "—"` : '"—"'), C.aplica.replace("$", C.piezas.join(" | "))]);
    // un tipo del programa se queda con su nombre: Escribe, y no { tipo: "escribe"; … }
    const nombres = new Set(a.sf.statements.filter(s => s.kind === K.TypeAliasDeclaration).map(s => s.name.text)), sin = pregunta(texto, C.piezas), nom = x => { const i = sin.indexOf(x); return i >= 0 && nombres.has(C.piezas[i]) ? C.piezas[i] : x; };
    D.piezas = C.piezas.map((p, i) => ({ entra: p, pregunta: cabe, cabe: r[i] === '"sí"', sale: nom(r[n + i]), ...(infiere.length && r[i] === '"sí"' ? { huecos: [[infiere[0], r[2 * n + i]]] } : {}) }));
    if (!C.suelto) { const v = D.piezas.map(p => p.sale).filter(x => x !== "never"), t = r[3 * n]; D.total = t; if (v.some(x => nombres.has(x))) { const [mismo] = pregunta(texto, [`[${t}] extends [${v.join(" | ")}] ? [${v.join(" | ")}] extends [${t}] ? 1 : 0 : 0`]); if (mismo !== "1") throw new Error("el total no es la unión de las piezas"); D.total = v.join(" | "); } }
  }
  if (C.modo === "objeto") {
    const orden = a.sf.statements.find(s => s.name && s.name.text === C.fuente).type.members.map(m => m.name.text), n = orden.length;
    if (pregunta(texto, [`[keyof ${C.fuente}] extends [${orden.map(k => `"${k}"`).join(" | ")}] ? 1 : 0`])[0] !== "1") throw new Error("faltan campos");
    const uno = k => `__Ver<Pick<${C.fuente}, "${k}">>`, r = pregunta(texto, [...orden.map(uno), ...orden.map(k => `__Ver<${C.aplica.replace("$", uno(k))}>`), `__Ver<${C.aplica.replace("$", C.fuente)}>`]);
    D.piezas = orden.map((k, i) => ({ entra: campo(r[i]), sale: campo(r[n + i]) || null }));
    D.total = r[2 * n]; const junto = "{ " + D.piezas.filter(p => p.sale).map(p => p.sale + "; ").join("") + "}"; const iguales = pregunta(texto, [`[${junto}] extends [${D.total}] ? [${D.total}] extends [${junto}] ? 1 : 0 : 0`])[0] === "1" && junto.length === D.total.length; D.total = iguales ? junto : D.total;   // el orden de los campos da igual: se deja el de entrada
    if (!iguales) throw new Error(`${C.sal}: ${junto} ≠ ${D.total}`);
  }
  a.cierra(); return D;
}

mkdirSync(SAL, { recursive: true }); let mal = 0;
for (const C of CALCULOS) {
  const texto = readFileSync(join(RAIZ, "programas", C.sal + ".ts"), "utf8"), D = { programa: C.sal + ".ts", typescript: VERSION, modo: C.modo, ...calcula(C, texto) };
  const f = join(SAL, C.sal + ".json"), nuevo = JSON.stringify(D) + "\n";
  if (comprobar) { const ok = existsSync(f) && readFileSync(f, "utf8") === nuevo; if (!ok) mal++; console.log(ok ? "bien" : "DISTINTO", C.sal); }
  else { writeFileSync(f, nuevo); console.log("escrito", C.sal, "·", D.piezas.length, "piezas"); }
}
process.exit(mal ? 1 : 0);
