# Lo que comparten las comprobaciones de los capítulos 22 y 23: copiar el proyecto, compilarlo y servir la carpeta web.
import re, os, shutil, subprocess, tempfile, threading, http.server, functools
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
def soluciones(cap):
    t = open(f'{R}/capitulos/{cap}.md').read(); s = t[t.index('## Solucionario'):]
    return [re.sub(r'(?m)^   ', '', c) for c in re.findall(r'```typescript\n(.*?)```', s, re.S)]
def copia(p): d = tempfile.mkdtemp(dir=R, prefix='.c-'); shutil.copytree(f'{R}/programas/{p}', d, dirs_exist_ok=True); return d
def cambia(d, f, *r):
    s = open(f'{d}/{f}').read()
    for a, b in r: assert s.count(a) == 1, (f, s.count(a), a); s = s.replace(a, b)
    open(f'{d}/{f}', 'w').write(s)
def corre(d, *c):
    r = subprocess.run(c, cwd=d, capture_output=True, text=True, env={**os.environ, 'PATH': R + '/node_modules/.bin:' + os.environ['PATH'], 'NODE_OPTIONS': '--disable-warning=ExperimentalWarning'}); return r.returncode, (r.stdout + r.stderr).strip()
def sirve(d):
    H = type('H', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *a: None}); s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=d)); threading.Thread(target=s.serve_forever, daemon=True).start(); return f'http://127.0.0.1:{s.server_port}/'
