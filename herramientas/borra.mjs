// borra.mjs · Qué borra Node de un programa de TypeScript antes de ejecutarlo. Escribe datos/borrados/<programa>.json, que es lo que enseña widgets/borra.mjs.
//   node herramientas/borra.mjs            node herramientas/borra.mjs --comprobar
// No decide nada: usa la función con la que Node borra los tipos (module.stripTypeScriptTypes) y mira qué letras se han vuelto espacios.
import { stripTypeScriptTypes } from "node:module";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), SAL = join(RAIZ, "datos/borrados"), comprobar = process.argv.includes("--comprobar");
mkdirSync(SAL, { recursive: true }); let mal = 0;
for (const nombre of ["14-borrar-1", "14-borrar-2"]) {
  const f = join(RAIZ, "programas", nombre + ".ts"), antes = readFileSync(f, "utf8").replace(/\n$/, ""), despues = stripTypeScriptTypes(antes);
  if (despues.length !== antes.length) throw new Error("no ha dejado los huecos");
  const borrado = []; let ini = -1;                                          // los trozos seguidos que han desaparecido
  for (let i = 0; i <= antes.length; i++) { const va = i < antes.length && antes[i] !== despues[i]; if (va && ini < 0) ini = i; if (!va && ini >= 0 && (i === antes.length || antes[i] !== " " || despues.slice(i).search(/\S|\n/) === 0 || antes[i + 1] === despues[i + 1])) { borrado.push([ini, i]); ini = -1; } }
  const r = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", f], { encoding: "utf8" }); if (r.status !== 0) throw new Error(r.stderr);
  const js = spawnSync(process.execPath, ["--input-type=module", "-e", despues], { encoding: "utf8" }); if (js.stdout !== r.stdout) throw new Error("no hacen lo mismo");
  const nuevo = JSON.stringify({ programa: nombre + ".ts", node: process.version, antes, borrado, escribe: r.stdout.trimEnd().split("\n") }) + "\n", sal = join(SAL, nombre + ".json");
  if (comprobar) { const ok = existsSync(sal) && readFileSync(sal, "utf8") === nuevo; if (!ok) mal++; console.log(ok ? "bien" : "DISTINTO", nombre); }
  else { writeFileSync(sal, nuevo); console.log("escrito", nombre, borrado.map(([a, b]) => JSON.stringify(antes.slice(a, b))).join(" "), r.stdout.trim()); }
}
process.exit(mal ? 1 : 0);
