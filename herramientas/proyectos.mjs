// proyectos.mjs · Lleva al libro los dos proyectos de la parte VI, compilados por tsc sin tocar nada.
//   node herramientas/proyectos.mjs            … --comprobar
// programas/22-cuestionario → datos/cuestionario/*.js y preguntas.json   ·   programas/23-visualizador → widgets/mini.mjs y datos/proyectos/23-grabacion.json
// Antes pasa los tipos y las pruebas de los dos. Con --comprobar mira también que la grabación del capítulo 23 sea la que escribe graba.ts.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync, cpSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), comprobar = process.argv.includes("--comprobar"), TMP = mkdtempSync(join(RAIZ, ".proyectos-")), TSC = join(RAIZ, "node_modules/.bin/tsc");
const corre = (cmd, args, cwd) => { const r = spawnSync(cmd, args, { cwd, encoding: "utf8" }); if (r.status !== 0) throw new Error(cwd + "\n" + r.stdout + r.stderr); return r.stdout; };
let mal = 0; const pon = (sal, t) => { const f = join(RAIZ, sal); if (comprobar) { const ok = existsSync(f) && readFileSync(f, "utf8") === t; if (!ok) mal++; console.log(ok ? "bien" : "DISTINTO", sal); } else { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, t); console.log("escrito", sal); } };
try {
  for (const p of ["22-cuestionario", "23-visualizador"]) { cpSync(join(RAIZ, "programas", p), join(TMP, p), { recursive: true }); corre(TSC, ["-p", "."], join(TMP, p)); corre(TSC, ["-p", "tsconfig.web.json"], join(TMP, p)); }
  corre(process.execPath, ["--test"], join(TMP, "22-cuestionario")); corre(process.execPath, ["--disable-warning=ExperimentalWarning", "graba.ts"], join(TMP, "23-visualizador"));
  const lee = f => readFileSync(join(TMP, f), "utf8");
  for (const f of ["juego.js", "pinta.js", "preguntas.js", "preguntas.json"]) pon("datos/cuestionario/" + f, lee("22-cuestionario/web/" + f));
  const mini = lee("23-visualizador/web/visualizador.mjs"); if (/^import /m.test(mini)) throw new Error("mini.mjs tiene que ir en un solo archivo"); pon("widgets/mini.mjs", mini);
  const g = lee("23-visualizador/grabacion.json"); pon("datos/proyectos/23-grabacion.json", g);
  if (comprobar) { const ok = readFileSync(join(RAIZ, "capitulos/23-visualizador.md"), "utf8").includes('{"grabacion":' + g + "}"); if (!ok) mal++; console.log(ok ? "bien" : "DISTINTO", "la grabación del capítulo 23"); }
} finally { rmSync(TMP, { recursive: true, force: true }); }
process.exit(mal ? 1 : 0);
