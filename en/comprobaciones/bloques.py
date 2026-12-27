"""bloques.py · los bloques de código de cada capítulo hacen lo mismo en los dos idiomas.

    python3 en/comprobaciones/bloques.py

Cada bloque ```typescript de capitulos/ y el suyo de en/chapters/ pasa, por separado, por el compilador y por Node:
los mismos errores (código y línea), el mismo final y las mismas cifras en lo que escriben.
Se compilan de dos maneras: como módulo y tal cual, que es como lo pega quien lee. Tal cual, un nombre inglés
puede chocar con uno del navegador (name, print, status…), y eso solo se ve así.
"""
import re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[2]
ES, EN = RAIZ / "capitulos", RAIZ / "en" / "chapters"


def bloques(t):
    return [re.sub(rf"^{m[1]}", "", m[2], flags=re.M) for m in re.finditer(r"^( *)```typescript\n(.*?)^ *```\s*$", t, re.S | re.M)]


def cifras(t):
    return re.findall(r"\d+(?:\.\d+)?", re.sub(r"(?s)\n\s+at .*|file:\S+", "", t))


mal = n = 0
with tempfile.TemporaryDirectory(dir=RAIZ) as d:
    d = Path(d); (d / "package.json").write_text('{ "type": "module" }')
    pares = []
    for q in sorted(EN.glob("*.md")):
        a, b = (bloques(f.read_text(encoding="utf-8")) for f in (next(ES.glob(q.name[:3] + "*")), q))
        if len(a) != len(b):
            print("✗", q.name, len(a), "bloques en español y", len(b), "en inglés"); mal += 1
        for i, x in enumerate(zip(a, b), 1):
            for k, t in zip("ab", x):
                (d / f"{q.stem}-{i}-{k}.ts").write_text(t + "\nexport {};\n", encoding="utf-8")
            pares.append(f"{q.stem}-{i}")
    TSC = [RAIZ / "node_modules/.bin/tsc", "--ignoreConfig", "--noEmit", "--strict", "--pretty", "false", "--target", "es2024", "--module", "nodenext",
                        "--lib", "es2024,dom", "--types", "node", "--allowImportingTsExtensions"]

    def errores_de(*archivos):
        r = subprocess.run([*TSC, *archivos], cwd=d, capture_output=True, text=True).stdout
        # TS2552 es TS2304 («no existe ese nombre») con una sugerencia detrás, y la sugerencia depende de cómo se llame
        return re.findall(r"^([\w.-]+\.ts)\((\d+),\d+\): error (TS\d+)", r.replace("TS2552", "TS2304"), re.M)
    errores = {}
    for f, l, c in errores_de(*(f.name for f in sorted(d.glob("*.ts")))):
        errores.setdefault(f, []).append((int(l), c))
    solos = []
    for f in sorted(d.glob("*.ts")):
        g = f.with_name("solo-" + f.name); g.write_text(f.read_text(encoding="utf-8").removesuffix("\nexport {};\n"), encoding="utf-8"); solos.append(g.name)
    with ThreadPoolExecutor(8) as ex:
        for lista in ex.map(errores_de, solos):
            for f, l, c in lista:
                errores.setdefault(f, []).append((int(l), c))
    for p in pares:
        n += 1; fin = []
        for k in "ab":
            s = subprocess.run(["node", "--disable-warning=ExperimentalWarning", f"{p}-{k}.ts"], cwd=d, capture_output=True, text=True, timeout=30)
            fin.append((s.returncode, s.stdout.count("\n"), cifras(s.stdout), (re.findall(r"^\w*Error", s.stderr, re.M) or [""])[0]))
        ea, eb = (sorted(errores.get(f"{p}-{k}.ts", [])) for k in "ab")
        if ea != eb or fin[0] != fin[1]:
            print("✗", p, "\n   ", ea, fin[0], "\n   ", eb, fin[1]); mal += 1
        sa, sb = (sorted(errores.get(f"solo-{p}-{k}.ts", [])) for k in "ab")
        if sa != sb:
            print("✗", p, "tal cual, sin export:\n   ", sa, "\n   ", sb); mal += 1
print(n, "bloques comparados;", mal, "diferencias")
sys.exit(bool(mal))
