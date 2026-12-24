# El visualizador del capítulo 23 en un navegador, lo que dice el apartado 3 y las soluciones de los ejercicios.   python3 comprobaciones/23/web.py   (hace falta playwright)
import sys, os, re, json, shutil; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from proyecto import *; from playwright.sync_api import sync_playwright
S = soluciones('23-visualizador'); d = copia('23-visualizador'); t = open(R + '/capitulos/23-visualizador.md').read()
try:
    print('tipos', corre(d, 'tsc')[0], '· graba', corre(d, 'node', 'graba.ts')); G = open(d + '/grabacion.json').read(); print('pasos', len(json.loads(G)['pasos']))
    e = re.search(r'```typescript\n(const notas.*?)```\n\n```text\n(.*?)```', t, re.S); open(d + '/fotos.ts', 'w').write(e[1] + 'export {};'); print('cuerdas y fotos', corre(d, 'node', 'fotos.ts')[1] == e[2].strip())
    # 1 · la suma: después de cada línea y en la última comprobación
    open(d + '/suma.ts', 'w').write('let pasos = 0; const mira = () => { pasos += 1; };\nlet suma = 0; mira();\nfor (let n = 1; n <= 5; n++) { mira(); suma += n; mira(); }\nmira(); console.log(suma); mira(); console.log(pasos); export {};'); print('1:', corre(d, 'node', 'suma.ts')[1].split())
    open(d + '/seis.ts', 'w').write('import { readFileSync } from "node:fs";\nimport type { Grabacion } from "./tipos.ts";\nconst grabacion: Grabacion = JSON.parse(readFileSync("grabacion.json", "utf8"));\n' + S[4]); print('6:', corre(d, 'tsc')[0], corre(d, 'node', 'seis.ts')[1])
    html = lambda g: '<!doctype html><meta charset="utf-8"><div id="a"></div><script type="module">import V from "./visualizador.mjs"; try { V.render({ model: { get: () => (' + g + ') }, el: document.querySelector("#a") }); } catch (e) { document.title = e.message; }</script>'
    def prueba(nombre, g, f):
        c, s = corre(d, 'tsc', '-p', 'tsconfig.web.json'); assert c == 0, s; open(d + '/web/index.html', 'w').write(html(g))
        with sync_playwright() as p: b = p.chromium.launch(); q = b.new_page(); q.on('pageerror', lambda e: print('ERROR', e)); q.goto(sirve(d + '/web')); q.wait_for_timeout(300); print(nombre, f(q)); b.close()
    v = lambda q: (next((l for l in q.inner_text('pre').split('\n') if l.startswith('▶')), ''), q.inner_text('p'), q.is_disabled('.atras'), q.is_disabled('.sigue'))
    def todo(q):
        n = 1
        while not q.is_disabled('.sigue'): q.click('.sigue'); n += 1
        return n, v(q)
    prueba('entero:', G, todo); prueba('3, vacía:', '{ codigo: [], pasos: [] }', lambda q: (v(q), q.title())); prueba('rota:', '{ codigo: ["a"], pasos: [{ linea: "1", datos: {} }] }', lambda q: q.title())
    V = 'visualizador.mts'; cambia(d, V, ('  <button class="atras">', '  <button class="inicio">Al principio</button>\n  <button class="atras">'), ('  pinta();\n}\n\nfunction busca', S[1] + S[2] + '  pinta();\n}\n\nfunction busca'), ('    datos.textContent = parejas.map(([n, v]) => n + " = " + v).join(" · ");\n', S[3])); print('2, 4 y 5: tipos', corre(d, 'tsc'))
    def teclas(q):
        r = []; q.focus('.sigue')
        for _ in range(4): q.keyboard.press('ArrowRight'); r.append(q.inner_text('p'))
        for _ in range(20): q.keyboard.press('ArrowRight')
        r.append(v(q)); q.keyboard.press('ArrowLeft'); r.append(('◀ desde el final', v(q))); q.click('.inicio'); r.append(v(q)); return r
    prueba('teclas:', G, teclas)
finally: shutil.rmtree(d)
