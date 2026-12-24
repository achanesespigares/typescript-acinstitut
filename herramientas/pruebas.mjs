// pruebas.mjs · Pasa las mismas pruebas a una función y a varias copias estropeadas a propósito. Escribe datos/pruebas/<nombre>.json (lo enseña widgets/pruebas.mjs).
//   node herramientas/pruebas.mjs            node herramientas/pruebas.mjs --comprobar
// Las pruebas las pasa Node (node --test); aquí solo se estropea la copia y se lee el resultado.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), DE = join(RAIZ, "programas/20-pruebas"), comprobar = process.argv.includes("--comprobar");
const bueno = readFileSync(join(DE, "leeNota.ts"), "utf8"), pruebas = readFileSync(join(DE, "leeNota.test.ts"), "utf8");
const VERSIONES = [["La buena", s => s], ["Sin quitar la coma", s => s.replace('Number(texto.replace(",", "."))', "Number(texto)")], ["Un signo cambiado", s => s.replace("n >= 0", "n > 0")],
  ["Sin mirar la casilla vacía", s => s.replace(/ {2}if \(texto[\s\S]*?\n {2}\}\n/, "")], ["Sin tope", s => s.replace(" && n <= 10", "")], ["Sin mirar qué ha salido", s => s.replace("return n >= 0 && n <= 10 ? n : undefined;", "return n;")]];
// Las líneas que cambian, para señalarlas
function compara(a, b) { const A = a.trimEnd().split("\n"), B = b.trimEnd().split("\n"), sal = []; let i = 0, j = 0; while (i < A.length || j < B.length) { if (A[i] === B[j]) { sal.push([" ", A[i]]); i++; j++; } else { const q = B.indexOf(A[i], j); if (i < A.length && q < 0) sal.push(["-", A[i++]]); else sal.push(["+", B[j++]]); } } return sal; }
const valor = s => s === undefined ? "undefined" : s;
const versiones = VERSIONES.map(([nombre, f]) => {
  const dir = mkdtempSync(join(tmpdir(), "pruebas-")), copia = f(bueno); if (nombre !== "La buena" && copia === bueno) throw new Error(nombre + ": no ha cambiado nada");
  writeFileSync(join(dir, "package.json"), '{ "type": "module" }'); writeFileSync(join(dir, "leeNota.ts"), copia); writeFileSync(join(dir, "leeNota.test.ts"), pruebas);
  const r = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", "--test", "--test-reporter=tap"], { cwd: dir, encoding: "utf8" }); rmSync(dir, { recursive: true });
  const res = [...r.stdout.matchAll(/^(not ok|ok) \d+ - (.*)\n {2}---\n([\s\S]*?)\n {2}\.\.\.$/gm)].map(([, ok, n, m]) => ok === "ok" ? { prueba: n, bien: true } : { prueba: n, bien: false, espera: valor((m.match(/^ {2}expected: (.*)$/m) || [])[1]), sale: valor((m.match(/^ {2}actual: (.*)$/m) || [])[1]).replace(/^\.NaN$/, "NaN") });
  return { nombre, codigo: compara(bueno, copia), pruebas: res };
});
if (versiones[0].pruebas.length !== 5 || versiones[0].pruebas.some(p => !p.bien)) throw new Error("la buena no pasa sus pruebas");
const sal = join(RAIZ, "datos/pruebas/20-pruebas.json"), nuevo = JSON.stringify({ programa: "leeNota.ts", versiones }) + "\n";
if (comprobar) { const ok = existsSync(sal) && readFileSync(sal, "utf8") === nuevo; console.log(ok ? "bien" : "DISTINTO", "20-pruebas"); process.exit(ok ? 0 : 1); }
writeFileSync(sal, nuevo); for (const v of versiones) console.log(v.nombre.padEnd(28), v.pruebas.map(p => p.bien ? "✓" : `✗ (${p.espera} / ${p.sale})`).join(" "));
