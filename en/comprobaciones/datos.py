"""datos.py · lo que contestan el compilador y Node a los programas en inglés tiene la misma forma que en español:
los mismos pasos, en las mismas líneas, los mismos errores (por código) y las mismas fichas en pie.

    python3 en/comprobaciones/datos.py
"""
import json, re, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[2]
ES, EN = RAIZ / "datos", RAIZ / "en" / "datos"


def lista(d, c):
    return sorted((d / c).glob("*.json"), key=lambda p: re.match(r"[\d]+", p.name)[0] + "-" + p.stem.split("-")[-1])


def forma(c, d):
    if c == "lecturas":
        return dict(lineas=len(d["codigo"]), errores=[(e["codigo"], e["linea"], len(e["mensaje"])) for e in d["errores"]],
                    lectura=[(s["linea"], [(len(v["opciones"]), len(v["quedan"])) for v in s["vars"]]) for s in d["lectura"]],
                    ejecucion=[(e.get("linea"), [v["clase"] for v in e.get("vars", {}).values()], "escribe" in e, "error" in e) for e in d["ejecucion"]])
    if c == "calculos":
        return dict(modo=d["modo"], piezas=[(p["sale"] is None, len(p.get("huecos", [])), p.get("cabe"), p.get("error", {}).get("codigo")) for p in d["piezas"]], total="total" in d)
    if c == "turnos":
        return dict(fin=d["fin"], pasos=[(p["l"], p["t"], len(p["micro"]), len(p["tareas"]), p["sal"]) for p in d["pasos"]], barras=d["barras"], salida=len(d["salida"]))
    if c == "modulos":
        return dict(pasos=[p["e"] for p in d["pasos"]], salida=len(d["salida"]))
    if c == "borrados":
        return dict(trozos=len(d["borrado"]), escribe=d["escribe"])
    if c == "pruebas":
        return dict(v=[[(p["bien"], p.get("espera"), p.get("sale")) for p in v["pruebas"]] for v in d["versiones"]])
    if c == "opciones":
        return dict(errores=[(e["codigo"], e["linea"]) for e in d["errores"]], casos=d["casos"])


mal = n = 0
for c in ("lecturas", "calculos", "turnos", "modulos", "borrados", "pruebas", "opciones"):
    a, b = lista(ES, c), lista(EN, c)
    if len(a) != len(b):
        print("✗", c, len(a), "en español y", len(b), "en inglés"); mal += 1
    for p, q in zip(a, b):
        x, y = (forma(c, json.loads(f.read_text(encoding="utf-8"))) for f in (p, q)); n += 1
        for k in x:
            if x[k] != y[k]:
                print("✗", p.name, "/", q.name, k, "\n   ", x[k], "\n   ", y[k]); mal += 1
print(n, "grabaciones comparadas;", mal, "diferencias")
sys.exit(bool(mal))
