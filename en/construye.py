"""construye.py · monta el libro en inglés en en/_obra y, con --web, lo construye con MyST en /en.

    python3 en/construye.py              capítulos, visualizadores y datos (sin web)
    python3 en/construye.py --web        además, la web en en/_obra/_build/html, lista para copiar a /en
    python3 en/construye.py --graba      antes, vuelve a preguntar al compilador y a Node con los programas en inglés
                                         (en/programs) y guarda lo que contestan en en/datos
    python3 en/construye.py --comprobar  lo mismo, sin guardar nada: se para si algo ha cambiado

Lo que contestan se guarda en el repositorio, como hace el libro en español con datos/: así, al publicar, no depende de la
versión de Node que haya ese día. Tras cambiar un programa hay que pasar --graba.
"""
import os, shutil, subprocess, sys
from pathlib import Path

EN = Path(__file__).resolve().parent
RAIZ, OBRA = EN.parent, EN / "_obra"
WIDGETS = [f"widgets/{n}.mjs" for n in ("sabe", "maquina", "borra", "turnos", "modulos", "pagina", "pruebas", "opciones",
                                        "cuestionario", "rutas", "hilo")]             # mini.mjs lo escribe proyectos.mjs
HERRAMIENTAS = [f"herramientas/{n}.mjs" for n in ("leer", "calcula", "borra", "turnos", "proyectos", "modulos", "pagina",
                                                  "pruebas", "opciones")]             # en este orden: pagina lee la grabación
TITULO_A_FONDO = 'content:"A fondo"', 'content:"In depth"'


def corre(*a, **k):
    subprocess.run(a, check=True, **k)


shutil.rmtree(OBRA, ignore_errors=True)
OBRA.mkdir()
for d in ("chapters", "datos"):
    if (EN / d).exists():
        shutil.copytree(EN / d, OBRA / d)
shutil.copytree(EN / "programs", OBRA / "programas")                                  # las herramientas los buscan ahí
shutil.copytree(EN / "programs", OBRA / "programs")                                   # y los capítulos, aquí
for f in ("index.md", "myst.yml"):
    shutil.copy(EN / f, OBRA / f)
shutil.copytree(RAIZ / "estilo", OBRA / "estilo")
css = OBRA / "estilo" / "ac-institut.css"
texto = css.read_text(encoding="utf-8")
if texto.count(TITULO_A_FONDO[0]) != 1:
    raise SystemExit("estilo/ac-institut.css: ya no está la cápsula «A fondo»")
css.write_text(texto.replace(*TITULO_A_FONDO) + (EN / "estilo-en.css").read_text(encoding="utf-8"), encoding="utf-8")
(OBRA / "node_modules").symlink_to(RAIZ / "node_modules")
shutil.copy(RAIZ / "package.json", OBRA)


def traduce(archivos, tabla):
    corre(sys.executable, EN / "traduce.py", *[x for f in archivos for x in (RAIZ / f, EN / "textos" / tabla.format(Path(f).name), OBRA / f)])


traduce(WIDGETS, "{}.txt")
graba = "--graba" in sys.argv
if graba or "--comprobar" in sys.argv:
    traduce(HERRAMIENTAS, "herramientas-{}.txt")
if graba:
    for d in ("lecturas", "calculos", "borrados", "turnos", "modulos", "paginas", "pruebas", "opciones", "cuestionario", "proyectos"):
        (OBRA / "datos" / d).mkdir(parents=True, exist_ok=True)
else:
    shutil.copy(EN / "datos" / "mini.mjs", OBRA / "widgets")
if graba or "--comprobar" in sys.argv:
    for f in HERRAMIENTAS:
        corre("node", "--disable-warning=ExperimentalWarning", OBRA / f, *([] if graba else ["--comprobar"]))
if graba:
    shutil.copy(OBRA / "widgets" / "mini.mjs", OBRA / "datos")
    shutil.rmtree(EN / "datos", ignore_errors=True)
    shutil.copytree(OBRA / "datos", EN / "datos")
    shutil.copy(EN / "datos" / "proyectos" / "23-recording.json", EN / "programs" / "23-viewer" / "recording.json")
if "--web" in sys.argv:
    corre(RAIZ / "node_modules" / ".bin" / "myst", "build", "--html", cwd=OBRA, env={**os.environ, "BASE_URL": "/en"})
    shutil.copytree(OBRA / "datos", OBRA / "_build" / "html" / "datos")
