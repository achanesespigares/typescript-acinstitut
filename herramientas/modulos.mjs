// modulos.mjs · En qué orden abre y prepara Node los archivos de un programa. Escribe datos/modulos/<carpeta>.json (lo enseña widgets/modulos.mjs).
//   node herramientas/modulos.mjs            node herramientas/modulos.mjs --comprobar
// Qué importa cada archivo se saca de su texto; en qué orden se preparan y qué escriben, de ejecutarlos en Node con una marca al principio y otra al final.
import { API } from "typescript/sync";
import { SyntaxKind as K } from "typescript/ast";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, readdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), comprobar = process.argv.includes("--comprobar");
const CARPETAS = { "18-modulos-1": "principal.ts", "18-modulos-2": "menu.ts" };
const corre = (dir, f) => spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", join(dir, f)], { encoding: "utf8" });
let mal = 0;
for (const [carpeta, entrada] of Object.entries(CARPETAS)) {
  const de = join(RAIZ, "programas", carpeta), dir = mkdtempSync(join(tmpdir(), "modulos-")), api = new API({ cwd: de }), archivos = {};
  for (const f of readdirSync(de).filter(f => f.endsWith(".ts"))) {
    const texto = readFileSync(join(de, f), "utf8"), sf = api.createProgram([join(de, f)], { target: 11, module: 199, allowImportingTsExtensions: true, noEmit: true }).getSourceFile(join(de, f)), importa = [];
    for (const s of sf.statements) if (s.kind === K.ImportDeclaration) {
      const todo = texto.slice(s.getStart(sf), s.end), solo = /^import type/.test(todo), nombres = todo.match(/\{(.*)\}/s)[1].split(",").map(x => x.trim()).filter(Boolean).map(x => ({ n: x.replace(/^type /, ""), tipo: solo || x.startsWith("type ") }));
      importa.push({ de: s.moduleSpecifier.text.replace("./", ""), nombres, solo });
    }
    archivos[f] = { codigo: texto.replace(/\n$/, "").split("\n"), importa };
    writeFileSync(join(dir, f), `console.log("\\u0001prepara ${f}");` + texto + `console.log("\\u0001listo ${f}");\n`);
  }
  api.close(); writeFileSync(join(dir, "package.json"), '{ "type": "module" }');
  // Primero se abren todos, siguiendo los import que quedan al borrar los tipos
  const pasos = [], abiertos = new Set(); const abre = (f, desde) => { if (abiertos.has(f)) { pasos.push({ e: "ya", f, desde }); return; } abiertos.add(f); pasos.push({ e: "abre", f, desde }); for (const i of archivos[f].importa) if (!i.solo) abre(i.de, f); };
  abre(entrada, null);
  const r = corre(dir, entrada), salida = []; for (const l of r.stdout.trimEnd().split("\n")) { const m = l.match(/^\u0001(\w+) (.*)$/); if (!m) salida.push(l); else if (m[1] === "prepara") pasos.push({ e: "prepara", f: m[2], sal: salida.length }); else { const u = pasos.findLast(p => p.e === "prepara" && p.f === m[2]); u.sal = salida.length; u.listo = true; } }
  if (r.status !== 0) { const m = r.stderr.match(/^\w*Error.*$/m)[0], l = r.stderr.match(/\/(\w+\.ts):(\d+)\n/); pasos.at(-1).error = m; pasos.at(-1).linea = Number(l[2]); salida.push(m); pasos.at(-1).sal = salida.length; }
  rmSync(dir, { recursive: true });
  const real = spawnSync(process.execPath, ["--disable-warning=ExperimentalWarning", "--experimental-default-type=module", join(de, entrada)], { encoding: "utf8" }), o = salida.filter(s => !/^\w*Error/.test(s)).join("\n");
  if (real.stdout.trimEnd() !== o) throw new Error(carpeta + ": sin marcas escribe otra cosa\n" + real.stdout + real.stderr);
  const sal = join(RAIZ, "datos/modulos", carpeta + ".json"), nuevo = JSON.stringify({ entrada, node: process.version, archivos, pasos, salida }) + "\n";
  if (comprobar) { const ok = existsSync(sal) && readFileSync(sal, "utf8") === nuevo; if (!ok) mal++; console.log(ok ? "bien" : "DISTINTO", carpeta); }
  else { writeFileSync(sal, nuevo); console.log("escrito", carpeta, pasos.map(p => p.e + " " + p.f + (p.error ? " ✗ " + p.error : "")).join(" | "), salida); }
}
process.exit(mal ? 1 : 0);
