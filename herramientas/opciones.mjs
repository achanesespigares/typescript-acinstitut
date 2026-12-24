// opciones.mjs · Qué dice el compilador de un mismo programa con cada combinación de opciones. Escribe datos/opciones/<programa>.json (lo enseña widgets/opciones.mjs).
//   node herramientas/opciones.mjs            node herramientas/opciones.mjs --comprobar
import { API } from "typescript/sync";
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), comprobar = process.argv.includes("--comprobar"), nombre = "21-opciones-1";
const OPS = ["strict", "noUncheckedIndexedAccess", "exactOptionalPropertyTypes", "noImplicitReturns", "noUnusedLocals"];
const texto = readFileSync(join(RAIZ, "programas", nombre + ".ts"), "utf8"), dir = mkdtempSync(join(tmpdir(), "opciones-")), f = join(dir, "p.ts"); writeFileSync(f, texto);
const casos = {}, errores = [];
for (let m = 0; m < 1 << OPS.length; m++) {
  const api = new API({ cwd: dir }), program = api.createProgram([f], { target: 11, module: 199, noEmit: true, types: [], lib: ["lib.es2024.d.ts", "lib.dom.d.ts"], ...Object.fromEntries(OPS.map((o, i) => [o, !!(m >> i & 1)])) });
  casos[m] = program.getSemanticDiagnostics(f).map(d => {
    const e = { codigo: d.code, linea: texto.slice(0, d.pos).split("\n").length, desde: d.pos - texto.lastIndexOf("\n", d.pos - 1) - 1, largo: d.end - d.pos, mensaje: d.text }, k = JSON.stringify(e); let i = errores.findIndex(x => JSON.stringify(x) === k); if (i < 0) i = errores.push(e) - 1; return i;
  }); api.close();
}
rmSync(dir, { recursive: true });
const sal = join(RAIZ, "datos/opciones", nombre + ".json"), nuevo = JSON.stringify({ programa: nombre + ".ts", typescript: createRequire(import.meta.url)("typescript/package.json").version, codigo: texto.trimEnd().split("\n"), opciones: OPS, errores, casos }) + "\n";
if (comprobar) { const ok = existsSync(sal) && readFileSync(sal, "utf8") === nuevo; console.log(ok ? "bien" : "DISTINTO", nombre); process.exit(ok ? 0 : 1); }
writeFileSync(sal, nuevo); console.log(errores); console.log(JSON.stringify(casos));
