# Saca del capítulo 19 su tsconfig y su index.html, compila la página y la prueba en un navegador, con las soluciones de los ejercicios 2 y 4.   python3 comprobaciones/19/web.py   (hace falta playwright)
import re, os, json, shutil, subprocess, tempfile, threading, http.server, functools
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); t = open(R + '/capitulos/19-pagina.md').read(); t21 = open(R + '/capitulos/21-opciones.md').read(); P = R + '/programas/19-pagina/'
conf = re.search(r'```json\n(.*?)```', t, re.S).group(1); html = re.search(r'```html\n(.*?)```', t, re.S).group(1); sol = t[t.index('## Solucionario'):]; cods = [re.sub(r'(?m)^   ', '', c) for c in re.findall(r'```typescript\n(.*?)```', sol, re.S)]
d = tempfile.mkdtemp(dir=R, prefix='.c19-'); w = lambda f, s: (os.makedirs(os.path.dirname(d + '/' + f), exist_ok=True), open(d + '/' + f, 'w').write(s))
try:
    for f in os.listdir(P): shutil.copy(P + f, d)
    n = open(P + 'notas.ts').read() + 'busca("#deshacer", HTMLButtonElement).addEventListener("click", () => {\n' + cods[1] + '});\n'; w('notas.ts', n)
    w('votos.ts', open(P + 'votos.ts').read() + cods[0]); c = json.loads(conf); c['files'].append('votos.ts'); [c['compilerOptions'].update({k: True}) for k in ('erasableSyntaxOnly', 'noUncheckedIndexedAccess', 'noImplicitReturns')]; w('tsconfig.json', json.dumps(c))
    r = subprocess.run(['npx', 'tsc', '-p', d], capture_output=True, text=True, cwd=R); print('tsc', r.returncode, r.stdout.strip(), sorted(os.listdir(d + '/web')))
    w('web/index.html', html.replace('</form>', '</form><button id="deshacer">Deshacer</button>')); w('web/votos.html', '<p id="cuenta"></p><button id="boton">Me gusta</button><button id="cero">Cero</button><script type="module" src="votos.js"></script>')
    H = type('H', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *a: None}); s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=d + '/web')); threading.Thread(target=s.serve_forever, daemon=True).start(); u = f'http://127.0.0.1:{s.server_port}/'
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(); g.on('pageerror', lambda e: print('ERROR', e)); g.goto(u); v = lambda: (g.inner_text('#lista'), g.inner_text('#media'), g.inner_text('#aviso')); print(v())
        for x in ('7,5', 'diez', '', '9'): g.fill('#casilla', x); g.click('text=Añadir'); print(repr(x), v())
        g.click('#deshacer'); print('deshacer', v()); g.goto(u + 'votos.html'); g.click('#boton'); g.click('#boton'); a = g.inner_text('#cuenta'); g.click('#cero'); print(a, '→', g.inner_text('#cuenta'))
finally: shutil.rmtree(d)
