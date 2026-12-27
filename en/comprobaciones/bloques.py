"""bloques.py · los bloques de código de cada capítulo hacen lo mismo en los dos idiomas.

    python3 en/comprobaciones/bloques.py

Cada bloque ```typescript de capitulos/ y el suyo de en/chapters/ pasa, por separado, por el compilador y por Node:
los mismos errores (código y línea), el mismo final y las mismas cifras en lo que escriben.
"""
import re, subprocess, sys, tempfile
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
    r = subprocess.run([RAIZ / "node_modules/.bin/tsc", "--ignoreConfig", "--noEmit", "--strict", "--pretty", "false", "--target", "es2024", "--module", "nodenext",
                        "--lib", "es2024,dom", "--types", "node", "--allowImportingTsExtensions", *map(str, sorted(d.glob("*.ts")))], cwd=d, capture_output=True, text=True).stdout
    errores = {}
    for f, l, c in re.findall(r"^([\w.-]+\.ts)\((\d+),\d+\): error (TS\d+)", r, re.M):
        errores.setdefault(f, []).append((int(l), c))
    for p in pares:
        n += 1; fin = []
        for k in "ab":
            s = subprocess.run(["node", "--disable-warning=ExperimentalWarning", f"{p}-{k}.ts"], cwd=d, capture_output=True, text=True, timeout=30)
            fin.append((s.returncode, s.stdout.count("\n"), cifras(s.stdout), (re.findall(r"^\w*Error", s.stderr, re.M) or [""])[0]))
        ea, eb = (sorted(errores.get(f"{p}-{k}.ts", [])) for k in "ab")
        if ea != eb or fin[0] != fin[1]:
            print("✗", p, "\n   ", ea, fin[0], "\n   ", eb, fin[1]); mal += 1
print(n, "bloques comparados;", mal, "diferencias")
sys.exit(bool(mal))
