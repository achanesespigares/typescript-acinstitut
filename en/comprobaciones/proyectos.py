"""proyectos.py · la página del capítulo 19 y los dos proyectos (22 y 23), con los archivos y las órdenes del libro en
inglés, en un navegador, y las respuestas de sus ejercicios.   python3 en/comprobaciones/proyectos.py   (hace falta playwright)

Es lo que hacen comprobaciones/19, 20, 22 y 23 con el libro en español. Se para en lo primero que no salga como dice el texto.
"""
import functools, http.server, json, os, re, shutil, subprocess, tempfile, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
RAIZ = Path(__file__).resolve().parents[2]; EN = RAIZ / "en"


def cap(n): return (EN / "chapters" / f"{n}.md").read_text(encoding="utf-8")
def respuestas(n): return [re.sub(r"(?m)^   ", "", c) for c in re.findall(r"```typescript\n(.*?)```", cap(n).split("## Answers")[1], re.S)]
def copia(p): d = Path(tempfile.mkdtemp(dir=RAIZ, prefix=".c-")); shutil.copytree(EN / "programs" / p, d, dirs_exist_ok=True); return d
def igual(que, sale, tiene):
    print("✓" if sale == tiene else "✗", que)
    if sale != tiene: raise SystemExit(f"   sale  {sale!r}\n   tiene {tiene!r}")
def cambia(d, f, *r):
    s = (d / f).read_text(encoding="utf-8")
    for a, b in r: assert s.count(a) == 1, (f, s.count(a), a); s = s.replace(a, b)
    (d / f).write_text(s, encoding="utf-8")
def corre(d, *c):
    r = subprocess.run(c, cwd=d, capture_output=True, text=True, env={**os.environ, "PATH": f"{RAIZ}/node_modules/.bin:" + os.environ["PATH"], "NODE_OPTIONS": "--disable-warning=ExperimentalWarning"}); return r.returncode, (r.stdout + r.stderr).strip()
def sirve(d):
    H = type("H", (http.server.SimpleHTTPRequestHandler,), {"log_message": lambda *a: None}); s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=d)); threading.Thread(target=s.serve_forever, daemon=True).start(); return f"http://127.0.0.1:{s.server_port}/"


def capitulo19(b):
    d = copia("19-page"); t = cap("19-page"); R = respuestas("19-page"); (d / "web").mkdir()
    try:
        c = json.loads(re.search(r"```json\n(.*?)```", t, re.S)[1]); c["files"].append("votes.ts"); (d / "tsconfig.json").write_text(json.dumps(c))
        with open(d / "grades.ts", "a") as f: f.write('find("#undo", HTMLButtonElement).addEventListener("click", () => {\n' + R[1] + "});\n")
        with open(d / "votes.ts", "a") as f: f.write(R[0])
        igual("19 · tsc", corre(d, "tsc", "-p", "."), (0, ""))
        (d / "web/index.html").write_text(re.search(r"```html\n(.*?)```", t, re.S)[1].replace("</form>", '</form><button id="undo">Undo</button>'))
        (d / "web/votes.html").write_text('<p id="count"></p><button id="button">I like it</button><button id="zero">Zero</button><script type="module" src="votes.js"></script>')
        u = sirve(d / "web"); g = b.new_page(); g.goto(u); v = lambda: (g.inner_text("#list"), g.inner_text("#average"), g.inner_text("#notice")); r = [v()]
        for x in ("7,5", "ten", "", "9"): g.fill("#box", x); g.click("text=Add"); r.append(v())
        g.click("#undo"); r.append(v()); no = "Type a number from 0 to 10"
        igual("19 · la página, con «7,5», «ten», vacía y 9, y deshacer", r, [("", "No grades yet", ""), ("7.5", "Average: 7.5", ""), ("7.5", "Average: 7.5", no), ("7.5", "Average: 7.5", no), ("7.5 · 9", "Average: 8.3", ""), ("7.5", "Average: 7.5", "")])
        g.goto(u + "votes.html"); g.click("#button"); g.click("#button"); a = g.inner_text("#count"); g.click("#zero"); igual("19 · poner a cero", (a, g.inner_text("#count")), ("2 votes", "0 votes"))
    finally: shutil.rmtree(d)


def capitulo20():
    d = copia("20-testing"); (d / "package.json").write_text('{ "type": "module" }'); R = respuestas("20-testing"); t = re.search(r"```typescript\n(test\(\"gets.*?)```", cap("20-testing"), re.S)[1]
    try:
        cab = 'import { test } from "node:test"; import assert from "node:assert/strict"; import { readGrade } from "./readGrade.ts";\nconst request = (who: string, ms: number): Promise<number> => new Promise((done, fail) => { setTimeout(() => (who === "Leo" ? fail(new Error("Leo")) : done(9)), ms); });\nconst first = <T>(list: T[]): T | undefined => list[0];\n'
        (d / "more.test.ts").write_text(cab + t + "".join(R)); c, s = corre(d, "node", "--test"); igual("20 · las pruebas del texto y de las respuestas", (c, re.findall(r"(?:# |ℹ )(pass \d+|fail \d+)", s)), (0, ["pass 11", "fail 0"]))
        salen = re.findall(r"✔ (.*?)(?: \(.*)?$", re.search(r"\$ node --test\n(.*?)```", cap("20-testing"), re.S)[1], re.M); igual("20 · los nombres de las pruebas", salen, re.findall(r'^test\("(.*?)"', (EN / "programs/20-testing/readGrade.test.ts").read_text(), re.M))
        cambia(d, "readGrade.ts", ("n <= 10", "n < 10")); c, s = corre(d, "node", "--test", "readGrade.test.ts"); igual("20 · la sexta avería pasa las cinco", c, 0)
    finally: shutil.rmtree(d)


def capitulo22(b):
    d = copia("22-quiz"); R = respuestas("22-quiz")
    try:
        c, s = corre(d, "npm", "run", "check"); igual("22 · npm run check", (c, re.findall(r"(?:# |ℹ )(pass \d+|fail \d+)", s)), (0, ["pass 5", "fail 0"])); igual("22 · npm run web", corre(d, "npm", "run", "web")[0], 0); u = sirve(d / "web")
        g = b.new_page(); v = lambda: re.sub(r"\n+", " / ", g.inner_text("main")); g.goto(u); g.wait_for_selector("button"); g.click("text=Before running"); r = [v()]; g.keyboard.press("Enter"); g.keyboard.type("3.5"); g.click("text=Answer"); r.append(v()); g.keyboard.press("Enter"); g.click("text=any"); r.append(v()); g.keyboard.press("Enter"); r.append(v())
        igual("22 · una partida con el teclado", r, ["1. When do types disappear? / Right! / Continue", "2. What is 7 / 2 in TypeScript? / Right! / Continue", "3. Some data comes in from outside. What type do you give it? / No. It was: unknown / Continue", "You got 2 out of 3 / Play again"])
        J = d / "web/questions.json"; J.write_text('[{"text":"<img src=x onerror=document.title=1>?","right":1}]'); g = b.new_context().new_page(); g.goto(u); g.wait_for_selector("button"); igual("22 · una etiqueta de HTML se ve como texto", (v(), g.title()), ("1. <img src=x onerror=document.title=1>? / Answer", "Quiz"))
        J.write_text("[]"); g = b.new_context().new_page(); g.goto(u); g.wait_for_timeout(300); igual("22 · sin preguntas", v(), "The questions could not be loaded.")
        cambia(d, "types.ts", ("export type State =\n", 'export type State =\n  | { phase: "welcome" }\n'), ('  | { kind: "continue" }', '  | { kind: "continue" }\n  | { kind: "start" }')); igual("22 ej. 2 · quién protesta", sorted(set(re.findall(r"^\S+?\.ts", corre(d, "tsc")[1], re.M))), ["draw.ts", "game.ts"]); shutil.copy(EN / "programs/22-quiz/types.ts", d)
        cambia(d, "types.ts", ('  | { kind: "continue" }', '  | { kind: "continue" }\n  | { kind: "skip" }')); cambia(d, "game.ts", ('    case "again":', R[0] + '    case "again":'))
        with open(d / "game.test.ts", "a") as f: f.write(R[1] + 'test("skip", () => { assert.deepEqual(play([{ kind: "skip" }, { kind: "skip" }]), { phase: "finished", score: 0 }); });\n')
        c, s = corre(d, "npm", "run", "check"); igual("22 ej. 3 y 4", (c, re.findall(r"(?:# |ℹ )(pass \d+|fail \d+)", s)), (0, ["pass 7", "fail 0"]))
    finally: shutil.rmtree(d)


def capitulo23(b):
    d = copia("23-viewer"); R = respuestas("23-viewer"); t = cap("23-viewer")
    try:
        igual("23 · tipos y record.ts", (corre(d, "tsc")[0], corre(d, "node", "record.ts")), (0, (0, "6"))); G = (d / "recording.json").read_text(); igual("23 · pasos", len(json.loads(G)["steps"]), 16)
        e = re.search(r"```typescript\n(const grades.*?)```\n\n```text\n(.*?)```", t, re.S); (d / "snap.ts").write_text(e[1] + "export {};"); igual("23 · la misma lista y las fotos", corre(d, "node", "snap.ts")[1], e[2].strip())
        (d / "sum.ts").write_text("let steps = 0; const look = () => { steps += 1; };\nlet total = 0; look();\nfor (let n = 1; n <= 5; n++) { look(); total += n; look(); }\nlook(); console.log(total); look(); console.log(steps); export {};"); igual("23 ej. 1", corre(d, "node", "sum.ts")[1].split(), ["15", "13"])
        (d / "six.ts").write_text('import { readFileSync } from "node:fs";\nimport type { Recording } from "./types.ts";\nconst recording: Recording = JSON.parse(readFileSync("recording.json", "utf8"));\n' + R[4]); igual("23 ej. 6", (corre(d, "tsc")[0], corre(d, "node", "six.ts")[1]), (0, "[ 6, 6, 6, 6 ]"))
        def abre(g):
            igual("23 · tsc de la web", corre(d, "tsc", "-p", "tsconfig.web.json"), (0, "")); (d / "web/index.html").write_text('<!doctype html><meta charset="utf-8"><div id="a"></div><script type="module">import V from "./viewer.mjs"; try { V.render({ model: { get: () => (' + g + ') }, el: document.querySelector("#a") }); } catch (e) { document.title = e.message; }</script>'); q = b.new_context().new_page(); q.goto(sirve(d / "web")); q.wait_for_timeout(300); return q
        v = lambda q: (next((l for l in q.inner_text("pre").split("\n") if l.startswith("▶")), ""), q.inner_text("p"), q.is_disabled(".back"), q.is_disabled(".next"))
        q = abre(G); n = 1
        while not q.is_disabled(".next"): q.click(".next"); n += 1
        igual("23 · entero", (n, v(q)), (16, ("▶ console.log(a);", "a = 6 · b = 0", False, True))); igual("23 ej. 3 · vacía", v(abre("{ code: [], steps: [] }")), ("", "", False, False)); igual("23 · rota", abre('{ code: ["a"], steps: [{ line: "1", values: {} }] }').title(), "The steps are missing")
        cambia(d, "viewer.mts", ('  <button class="back">', '  <button class="start">Start</button>\n  <button class="back">'), ("  draw();\n}\n\nfunction find", R[1] + R[2] + "  draw();\n}\n\nfunction find"), ('    values.textContent = pairs.map(([n, v]) => n + " = " + v).join(" · ");\n', R[3])); igual("23 ej. 2, 4 y 5 · tipos", corre(d, "tsc"), (0, ""))
        q = abre(G); r = []; q.focus(".next")
        for _ in range(4): q.keyboard.press("ArrowRight"); r.append(q.inner_text("p"))
        for _ in range(20): q.keyboard.press("ArrowRight")
        r.append(v(q)); q.keyboard.press("ArrowLeft"); r.append(v(q)); q.click(".start"); r.append(v(q))
        igual("23 ej. 2, 4 y 5 · teclas", r, ["a = 48 · b = 18 *", "a = 48 · b = 18", "a = 48 · b = 18 · remainder = 12 *", "a = 18 * · b = 18 · remainder = 12", ("▶ console.log(a);", "a = 6 · b = 0", False, True), ("▶ while (b !== 0) {", "a = 6 · b = 0", False, False), ("▶ let a = 48;", "a = 48 *", True, False)])
    finally: shutil.rmtree(d)


with sync_playwright() as p:
    nav = p.chromium.launch(); capitulo19(nav); capitulo20(); capitulo22(nav); capitulo23(nav); nav.close()
