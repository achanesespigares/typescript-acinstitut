# Mirar y ver · TypeScript · cómo piensa tu código

[![DOI](https://zenodo.org/badge/github/1510218445.svg)](https://doi.org/10.5281/zenodo.25641634)

Libro de TypeScript de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo») y publicación en GitHub Pages, en <https://typescript.antonychanes.com>.

Completo: 23 capítulos en seis partes. Hecho con **TypeScript 7.1** y **Node 22**.

```
capitulos/                un fichero por capítulo
programas/                los programas que enseñan los visualizadores
widgets/sabe.mjs          lo que sabe el compilador en cada línea, y lo que pasa al ejecutar
widgets/maquina.mjs       los tipos que se calculan, pieza a pieza
widgets/borra.mjs         los tipos que se borran antes de ejecutar
widgets/turnos.mjs        el reloj y las colas: quién va ahora y quién espera
widgets/modulos.mjs       quién importa a quién, y en qué orden
widgets/pagina.mjs        páginas que se pueden tocar, a cámara lenta
widgets/pruebas.mjs       las mismas pruebas contra versiones estropeadas
widgets/opciones.mjs      los interruptores del compilador
widgets/cuestionario.mjs  el proyecto del capítulo 22, con el mapa de sus estados y la frontera
widgets/mini.mjs          el visualizador del capítulo 23, tal como lo escribe tsc
datos/lecturas/           lo que contestaron el compilador y Node
datos/calculos/           lo que contestó el compilador de cada tipo calculado
herramientas/leer.mjs     se lo pregunta (tras cambiar un programa) y lo guarda; con --comprobar, solo mira si ha cambiado
herramientas/calcula.mjs  lo mismo, para los tipos calculados
herramientas/borra.mjs    lo que borra Node (datos/borrados)
herramientas/turnos.mjs   el orden en que pasa todo (datos/turnos)
herramientas/modulos.mjs, pagina.mjs, pruebas.mjs, opciones.mjs   los datos de los cuatro anteriores
herramientas/proyectos.mjs   comprueba los dos proyectos, los compila y los lleva al libro
herramientas/vista.py     una vista previa en una sola página
comprobaciones/           lo que afirman el texto y los solucionarios, comprobado
```

```bash
npm ci
npx myst start
node herramientas/leer.mjs
node herramientas/calcula.mjs
node herramientas/borra.mjs
node herramientas/turnos.mjs
node herramientas/proyectos.mjs
for h in modulos pagina pruebas opciones; do node herramientas/$h.mjs; done
```

## Cómo citarlo

Chanes Espigares, A. (2026). *Mirar y ver · TypeScript · cómo piensa tu código* (versión 0.1.0). AC Institut. <https://doi.org/10.5281/zenodo.25641635>

Ese DOI lleva siempre a la 0.1.0. Para recomendar el libro en general, usa <https://doi.org/10.5281/zenodo.25641634>, que lleva a la última versión.

## Licencia

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). Los programas escritos para el libro pueden copiarse, modificarse y compartirse libremente para aprender o enseñar. © Antonio Chanes Espigares · AC Institut.
