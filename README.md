# Mirar y ver · TypeScript · cómo piensa tu código

Libro de TypeScript de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo») y publicación en GitHub Pages, en <https://typescript.antonychanes.com>.

Está creciendo: partes I, II y III. Hecho con **TypeScript 7.1** y **Node 22**.

```
capitulos/                un fichero por capítulo
programas/                los programas que enseñan los visualizadores
widgets/sabe.mjs          lo que sabe el compilador en cada línea, y lo que pasa al ejecutar
widgets/maquina.mjs       los tipos que se calculan, pieza a pieza
datos/lecturas/           lo que contestaron el compilador y Node
datos/calculos/           lo que contestó el compilador de cada tipo calculado
herramientas/leer.mjs     se lo pregunta (tras cambiar un programa) y lo guarda; con --comprobar, solo mira si ha cambiado
herramientas/calcula.mjs  lo mismo, para los tipos calculados
herramientas/vista.py     una vista previa en una sola página
comprobaciones/           lo que afirman el texto y los solucionarios, comprobado
```

```bash
npm ci
npx myst start
node herramientas/leer.mjs
node herramientas/calcula.mjs
```

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). Los programas escritos para el libro pueden copiarse, modificarse y compartirse libremente para aprender o enseñar. © Antonio Chanes Espigares · AC Institut.
