# El proyecto del capítulo 22 con las órdenes del texto, en un navegador, y las soluciones de los ejercicios 2 a 5.   python3 comprobaciones/22/web.py   (hace falta playwright)
import sys, os, re, json, shutil; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from proyecto import *; from playwright.sync_api import sync_playwright
S = soluciones('22-cuestionario'); d = copia('22-cuestionario')
try:
    c, s = corre(d, 'npm', 'run', 'comprueba'); print('comprueba', c, re.findall(r'(?:# |ℹ )(pass \d+|fail \d+)', s)); print('web', corre(d, 'npm', 'run', 'web')[0]); u = sirve(d + '/web')
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(); g.on('pageerror', lambda e: print('ERROR', e)); v = lambda: g.inner_text('main').replace('\n', ' / ')
        g.goto(u); g.wait_for_selector('button'); print(v()); g.click('text=Antes de ejecutar'); print(v()); g.keyboard.press('Enter'); print('Intro:', v()); g.keyboard.type('3,5'); g.click('text=Responder'); print(v()); g.keyboard.press('Enter'); g.click('text=any'); print(v()); g.keyboard.press('Enter'); print(v()); g.keyboard.press('Enter'); print(v())
        J = d + '/web/preguntas.json'; bien = open(J).read()
        open(J, 'w').write('[{"texto":"¿<img src=x onerror=document.title=1>?","buena":1}]'); g = b.new_context().new_page(); g.goto(u); g.wait_for_selector('button'); print('etiqueta:', v(), '| título', g.title())
        open(J, 'w').write('[]'); g = b.new_context().new_page(); g.goto(u); g.wait_for_timeout(300); print('vacío:', v()); open(J, 'w').write(bien); b.close()
    # 2 · ¿quién protesta?
    cambia(d, 'tipos.ts', ('export type Estado =\n', 'export type Estado =\n  | { fase: "bienvenida" }\n'), ('  | { tipo: "sigue" }', '  | { tipo: "sigue" }\n  | { tipo: "empieza" }')); c, s = corre(d, 'tsc'); print('2:', c, sorted(set(re.findall(r'^\S+?\.ts', s, re.M)))); shutil.copy(R + '/programas/22-cuestionario/tipos.ts', d)
    # 3 y 4
    cambia(d, 'tipos.ts', ('  | { tipo: "sigue" }', '  | { tipo: "sigue" }\n  | { tipo: "salta" }')); print('3 sin la regla:', corre(d, 'tsc')[0]); cambia(d, 'juego.ts', ('    case "otraVez":', S[0] + '    case "otraVez":'))
    open(d + '/juego.test.ts', 'a').write(S[1] + 'test("saltar", () => { assert.deepEqual(juega([{ tipo: "salta" }, { tipo: "salta" }]), { fase: "final", aciertos: 0 }); });\n'); c, s = corre(d, 'npm', 'run', 'comprueba'); print('3 y 4:', c, re.findall(r'(?:# |ℹ )(pass \d+|fail \d+)', s) or s)
    print('5:', [abs(n - 0.333) <= 0.005 for n in (0.33, 0.3)])
finally: shutil.rmtree(d)
