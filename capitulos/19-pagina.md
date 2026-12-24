---
title: "Una página que responde"
subtitle: ¿Y quién se entera de que han pulsado?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En un partido hay alguien que cuenta los goles y un marcador que los enseña.

Cuando hay gol, primero cambia **la cuenta**. Después, alguien mira la cuenta y pone el número en el marcador. Nadie decide el resultado mirando el marcador.

## La pregunta

Una página tiene botones, casillas y textos. ¿Cómo se entera el programa de que alguien ha pulsado? ¿Y quién manda, lo que se ve o lo que se sabe?

## La idea

| En el partido | En la página |
|---|---|
| La cuenta de goles | El **estado**: una variable |
| El marcador | Lo que se ve |
| «¡Gol!» | Un **evento**: han pulsado un botón |
| Poner el número | Una función, `pinta()` |

Y siempre en este orden: **evento → estado → pintar**.

## Construcción

### 1 · ¿Está la casilla?

La página está escrita en HTML. El programa busca sus piezas con `document.querySelector`: `"#nota"` quiere decir «la que se llame `nota`».

:::{tip} Predice
Buscamos una casilla y le ponemos un texto. ¿De qué puede quejarse el compilador?
:::

```{literalinclude} ../programas/19-pagina-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/19-pagina-1.json","titulo":"Dos cosas que no sabe","etiqueta":"1 · querySelector","idea":"El compilador no ha leído tu HTML. No sabe qué hay en la página.","soloLee":true,
"notas":{"2":"Puede no haber nada con ese nombre: `null`. Y si lo hay, solo sabe que es un `Element`, una pieza cualquiera."},
"traduce":"Son dos quejas. Que a lo mejor no está. Y que un `Element` cualquiera no tiene `value`: eso es de las casillas."}
```

La página es **de fuera**, como los datos del capítulo 15. Y se trata igual: preguntando.

### 2 · Preguntar

Las piezas de una página son clases que existen al ejecutar: `HTMLInputElement` es una casilla, `HTMLButtonElement` es un botón. Con ellas sí funciona `instanceof`.

```{literalinclude} ../programas/19-pagina-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/19-pagina-2.json","titulo":"De «algo» a «una casilla»","etiqueta":"2 · instanceof","idea":"Dos preguntas, y cada una enseña algo.","soloLee":true,"sinFichas":true,
"notas":{"2":"O no está, o es una pieza cualquiera.","3":"No está. Mejor pararse aquí, con un mensaje claro.","5":"Está. Pero ¿qué es?","6":"Es una casilla: ya se puede usar `value`."}}
```

### 3 · Una sola frontera

Hacer eso con cada pieza cansa. Lo escribimos una vez, con un hueco:

```{literalinclude} ../programas/19-pagina/busca.ts
:language: typescript
```

Lo nuevo es `clase: new () => T`. Quiere decir «dame una clase, y `T` será lo que esa clase fabrica». Así, `busca("#nota", HTMLInputElement)` devuelve un `HTMLInputElement`, comprobado de verdad.

Verás por ahí `document.querySelector("#nota") as HTMLInputElement`. Es más corto, y es fiarse. El día que alguien cambie el HTML, el error saldrá lejos de aquí.

### 4 · Evento, estado, pintar

Un botón de «me gusta». Esta página es **de verdad**: funciona con el programa que la acompaña. Toca el botón y mira qué líneas se ejecutan.

```{anywidget} ../widgets/pagina.mjs
{"archivo":"datos/paginas/19-pagina-votos.mjs","titulo":"Me gusta","etiqueta":"4 · Un botón","idea":"El estado es una sola variable, `votos`.","toca":"El programa ya se ha preparado y está esperando. **Pulsa el botón.**",
"notas":{"12":"Han pulsado. Lo primero, cambiar **el estado**.","13":"El estado ya vale otra cosa, pero mira la página: todavía no se ha enterado.","8":"Ahora se pinta: se mira el estado y se escribe."},"fin":"Listo. Vuelve a esperar, sin gastar nada. Pulsa «Volver a la página» y dale otra vez."}
```

`addEventListener` no ejecuta la función: la deja apuntada. Cuando pulsen, irá a la cola de tareas del capítulo 17.

¿Por qué no leer los votos de la pantalla y sumarle uno? Porque en la pantalla pone «1 voto», que es un texto para personas. El que sabe es el estado. La pantalla **solo enseña**.

### 5 · Con una casilla

Ahora, una página que pide notas y saca la media. Prueba con `7,5`, con `diez` y con la casilla vacía.

```{anywidget} ../widgets/pagina.mjs
{"archivo":"datos/paginas/19-pagina-notas.mjs","titulo":"La media de la clase","etiqueta":"5 · Un formulario","idea":"`leeNota` es la función del capítulo 15: la frontera.","toca":"Escribe una nota y pulsa «Añadir». Prueba también a equivocarte.",
"notas":{"21":"Un formulario, si no le dices nada, recarga la página entera. Con esto, no.","22":"Lo que hay en la casilla es **siempre texto**. Pasa por la frontera.","23":"¿Ha salido una nota?","24":"No. El estado guarda las notas que había y añade un aviso.","26":"Sí. Un estado nuevo, con una nota más y sin aviso.","27":"Se vacía la casilla para la siguiente.","29":"El estado ya está. Falta que se vea.","14":"`pinta` no sabe qué ha pasado. Solo mira el estado.","15":"Las notas, una detrás de otra.","16":"La media, si hay alguna.","17":"Y el aviso. Si no hay, queda vacío, y así **se borra solo** el anterior."},"fin":"Una vuelta entera. Vuelve a la página y prueba otra cosa."}
```

`pinta()` lo escribe todo cada vez, aunque solo haya cambiado una cosa. Parece un derroche, y es una gran ventaja: la página **no puede** quedarse a medias, con un aviso viejo junto a una nota nueva.

### 6 · El texto de los demás

Para poner texto en la página hay dos maneras, y una es peligrosa:

| | Si alguien escribe `<img src=x onerror="…">` en su nombre |
|---|---|
| `textContent` | Se ven esas letras, tal cual |
| `innerHTML` | El navegador lo toma por HTML y **ejecuta** lo que lleve dentro |

Con `innerHTML`, quien escriba en tu página puede meter su programa en el navegador de los demás. Lo que venga de una persona, siempre con `textContent`.

### 7 · Llevarla al navegador

Node sabe borrar los tipos. **Un navegador, no**: hay que darle JavaScript. Eso lo hace `tsc`.

En `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "es2024",
    "module": "esnext",
    "moduleResolution": "bundler",
    "lib": ["es2024", "dom"],
    "types": [],
    "outDir": "web",
    "rewriteRelativeImportExtensions": true,
    "verbatimModuleSyntax": true
  },
  "files": ["notas.ts"]
}
```

Al ejecutar `npx tsc`, en la carpeta `web` aparecen los mismos archivos sin tipos, y con los `import` acabados en `.js`. Falta la página, `web/index.html`:

```html
<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>Notas</title>
<form id="formulario">
  <label for="casilla">Nota</label>
  <input id="casilla">
  <button>Añadir</button>
</form>
<p id="aviso"></p>
<p id="lista"></p>
<p id="media"></p>
<script type="module" src="notas.js"></script>
</html>
```

La línea de `charset` parece un adorno. Sin ella, el botón puede poner «AÃ±adir».

Otro detalle: los módulos no se cargan si abres el archivo con doble clic. Hace falta un servidor, aunque sea en tu ordenador. Con Python basta: `python3 -m http.server`, desde la carpeta `web`.

En proyectos grandes se usa una herramienta que hace todo esto y recarga la página mientras escribes. La más conocida es Vite.

:::{admonition} ¿Y React?
:class: seealso
Verás muchas páginas hechas con React, Vue o Svelte. La idea de fondo es la de este capítulo: un estado, y una función que dice cómo se ve. Lo que añaden es pintar **solo lo que ha cambiado**, y hacerlo con miles de piezas.

Si entiendes evento → estado → pintar, ya sabes de qué van.
:::

## Conexiones

- `pinta()` es una función en el sentido de matemáticas: al mismo estado, la misma pantalla. *pantalla = f(estado)*.
- Todos los visualizadores de este libro están hechos así. En el último capítulo abriremos uno.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"haskell","ruta":"/capitulos/io","texto":"Separar lo que calcula de lo que toca el mundo."},
{"libro":"go","ruta":"/capitulos/chat","texto":"El otro lado: un servidor que atiende a muchos a la vez."}
]}
```

## La grieta

Has probado la página tú, a mano: `7,5`, `diez`, la casilla vacía.

Dentro de un mes cambiarás una línea. ¿Volverás a probarlo todo? ¿Y dentro de un año, con cincuenta pantallas?

## Ejercicios

1. **¿Qué es estado?** En una página con un cronómetro, di qué es estado y qué se puede calcular a partir de él: los segundos que han pasado, el texto «02:35», si está en marcha, el color del botón.

2. **Un botón más.** Añade al «me gusta» un botón que lo ponga a cero. ¿Qué tres cosas hay que escribir?

3. **¿Dónde está el fallo?** Alguien ha escrito esto. Funciona hasta que hay diez votos. ¿Por qué?

   ```typescript
   boton.addEventListener("click", () => {
     const antes = Number(cuenta.textContent?.slice(0, 1));
     cuenta.textContent = antes + 1 + " votos";
   });
   ```

4. **Quitar la última.** En la página de las notas, escribe lo que haría un botón «Deshacer», sin tocar `pinta()`.

## Solucionario

1. Estado: los segundos y si está en marcha. El texto y el color se calculan. Si guardas algo que se puede calcular, tarde o temprano dejará de coincidir.
2. El botón en el HTML, buscarlo y apuntar qué hace:

   ```typescript
   const cero = busca("#cero", HTMLButtonElement);
   cero.addEventListener("click", () => {
     votos = 0;
     pinta();
   });
   ```

3. Lee la cuenta de la pantalla, y solo la primera cifra. De «10 votos» coge el 1, y vuelve a poner 2. La cuenta tiene que estar en una variable.
4. Solo se cambia el estado:

   ```typescript
   estado = { notas: estado.notas.slice(0, -1), aviso: "" };
   pinta();
   ```
