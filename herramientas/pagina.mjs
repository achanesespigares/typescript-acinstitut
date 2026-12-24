// pagina.mjs · Prepara las páginas que se pueden tocar en el libro. Escribe datos/paginas/<programa>.mjs (lo ejecuta widgets/pagina.mjs).
//   node --disable-warning=ExperimentalWarning herramientas/pagina.mjs            … --comprobar
// El programa es el de programas/19-pagina, tal cual: se juntan sus archivos, Node le borra los tipos y se añade una sonda delante de cada instrucción,
// que apunta por qué línea va y cuánto vale el estado. Antes, el compilador tiene que darlo por bueno.
import { API } from "typescript/sync";
import { SyntaxKind as K } from "typescript/ast";
import { stripTypeScriptTypes } from "node:module";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), DE = join(RAIZ, "programas/19-pagina"), comprobar = process.argv.includes("--comprobar");
const PAGINAS = [
  { de: "votos.ts", estado: "votos", html: '<p id="cuenta"></p>\n<button id="boton">Me gusta</button>' },
  { de: "notas.ts", estado: "estado", html: '<form id="formulario">\n  <label for="casilla">Nota</label>\n  <input id="casilla" autocomplete="off">\n  <button>Añadir</button>\n</form>\n<p id="aviso"></p>\n<p id="lista"></p>\n<p id="media"></p>' },
];
const tsc = spawnSync(join(RAIZ, "node_modules/.bin/tsc"), ["--noEmit", "--ignoreConfig", "--strict", "--allowImportingTsExtensions", "--verbatimModuleSyntax", "--target", "es2024", "--lib", "es2024,dom", "--types", "", ...PAGINAS.map(p => join(DE, p.de))], { encoding: "utf8" });
if (tsc.status !== 0) throw new Error(tsc.stdout);
const api = new API({ cwd: DE }), hijos = n => { const h = []; n.forEachChild(c => { h.push(c); }); return h; }, abre = f => api.createProgram([f], { target: 11, module: 199 }).getSourceFile(f);
const sinImport = t => t.replace(/^import .*\n/gm, m => " ".repeat(m.length - 1) + "\n").replace(/^export /gm, "       ");
let mal = 0;
for (const P of PAGINAS) {
  const texto = readFileSync(join(DE, P.de), "utf8"), sf = abre(join(DE, P.de)), pone = [], linea = p => texto.slice(0, p).split("\n").length, traidos = [];
  const ve = x => { if (x.statements && (x.kind === K.Block || x.kind === K.SourceFile)) for (const s of x.statements) { if (s.kind === K.ImportDeclaration) traidos.push(s.moduleSpecifier.text.replace("./", "")); else if (![K.TypeAliasDeclaration, K.FunctionDeclaration].includes(s.kind)) pone.push([s.getStart(sf), `__p(${linea(s.getStart(sf))}, () => ${P.estado});`]); } for (const c of hijos(x)) ve(c); };
  ve(sf); const con = pone.sort((a, b) => b[0] - a[0]).reduce((t, [p, s]) => t.slice(0, p) + s + t.slice(p), texto);
  const cuerpo = [...traidos.map(f => sinImport(readFileSync(join(DE, f), "utf8"))), sinImport(con)].map(t => stripTypeScriptTypes(t).replace(/[ \t]+$/gm, "").replace(/\n{2,}/g, "\n")).join("\n");
  const nombre = "19-pagina-" + P.de.replace(".ts", ""), nuevo = `// Lo escribe herramientas/pagina.mjs a partir de programas/19-pagina/${P.de}\nexport const D = ${JSON.stringify({ programa: P.de, codigo: texto.trimEnd().split("\n"), html: P.html, estado: P.estado })};\nexport function arranca(document, __p) {\n${cuerpo.trim()}\n}\n`, sal = join(RAIZ, "datos/paginas", nombre + ".mjs");
  if (comprobar) { const ok = existsSync(sal) && readFileSync(sal, "utf8") === nuevo; if (!ok) mal++; console.log(ok ? "bien" : "DISTINTO", nombre); }
  else { writeFileSync(sal, nuevo); console.log("escrito", nombre); }
}
api.close(); process.exit(mal ? 1 : 0);
