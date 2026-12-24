---
title: "Un cuestionario en el navegador"
subtitle: ¿Cómo se juntan todas las piezas?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En un juego de mesa hay un tablero, unas reglas y una caja con cartas.

El tablero no sabe las reglas. Las cartas tampoco. Por eso puedes cambiar las cartas sin inventar otro juego.

## La pregunta

Queremos una página que haga preguntas, diga si has acertado y cuente los aciertos. ¿Por dónde se empieza?

## La idea

Por **los tipos**. Primero se escribe qué hay. El código viene después, y casi se deja llevar.

| En la mesa | En el proyecto | Archivo |
|---|---|---|
| Qué piezas hay | Los tipos | `tipos.ts` |
| Las reglas | De un estado y una acción, sale otro estado | `juego.ts` |
| Mirar que las cartas estén bien | La frontera | `preguntas.ts` |
| El tablero | Lo que se ve | `pinta.ts` |
| Sentarse a jugar | Juntarlo | `principal.ts` |

## Construcción

### 1 · Qué hay

Coge papel antes que teclado. En cada momento del juego, ¿qué está pasando?

- Te está **preguntando**.
- Te ha **corregido**, y espera a que sigas.
- Ha llegado al **final**.

Son tres fases, y no se parecen. Al final no hay «número de pregunta». Mientras pregunta, aún no se sabe si has acertado. Es una unión con etiqueta, la del capítulo 7:

```{literalinclude} ../programas/22-cuestionario/tipos.ts
:language: typescript
```

Con esto ya no se puede escribir un estado absurdo, como un final que siga preguntando. **No compila.**

### 2 · Las reglas

:::{tip} Predice
Estás en `corregida` y alguien pulsa otra vez la misma respuesta. ¿Qué tendría que pasar?
:::

```{literalinclude} ../programas/22-cuestionario/juego.ts
:language: typescript
```

`siguiente` no toca la página, ni guarda nada, ni cambia el estado que recibe. Le das un estado y una acción, y te da **otro** estado.

Y si la acción no toca en ese momento, devuelve el mismo. Un doble clic no suma dos aciertos.

### 3 · Míralo

Este es el cuestionario **de verdad**, con sus reglas. Juega, y mira por dónde vas en el mapa.

```{anywidget} ../widgets/cuestionario.mjs
{"modo":"mapa","titulo":"Tres estados y tres acciones","etiqueta":"3 · El mapa","idea":"Cada vez que pulsas, sale una acción. Y la acción lleva a otro estado.",
"notas":{"inicio":"Contesta a la primera pregunta. Prueba también a fallar.","bien":"Ha llegado la acción `responde`. La respuesta es la buena: un acierto más, y a `corregida`.","mal":"Ha llegado la acción `responde`. No era. Se pasa a `corregida` igual, con los mismos aciertos.","sigue":"Quedan preguntas: otra vez a `preguntando`, con un número más.","final":"No quedaban. Mira el estado: ya no hay `numero`, porque aquí no significa nada.","otraVez":"Vuelta a empezar. Es el mismo estado del principio.","atras":"**Has viajado al pasado.** Nadie ha deshecho nada: cada estado sigue guardado, y basta con volver a pintarlo. Si contestas ahora, empieza otro futuro."}}
```

Cuando llegues al final, pulsa una de las acciones de abajo. La página vuelve a ese momento.

Eso no lo hemos programado: **sale gratis**. Como `siguiente` nunca cambia un estado, los anteriores siguen enteros. Es la **copia** del capítulo 3, y no otro nombre para la misma ficha.

### 4 · Las cartas

Las preguntas van en un archivo aparte. Quien las escriba no tiene por qué saber programar:

```{literalinclude} ../programas/22-cuestionario/web/preguntas.json
:language: json
```

`buena` es el sitio de la respuesta en la lista. Se cuenta desde 0.

Ese archivo es **de fuera**: puede venir con cualquier cosa. Así que pasa por la frontera, como en el capítulo 15:

```{literalinclude} ../programas/22-cuestionario/preguntas.ts
:language: typescript
```

Fíjate en dos detalles:

- En el JSON no hay `tipo`. La etiqueta **la ponemos nosotros**, al ver si hay opciones.
- Un tipo no puede decir «`buena` está en la lista». Eso solo lo puede mirar el programa, y se mira una vez, aquí.

Rómpelo tú. O escribe tus preguntas: funcionan al momento.

```{anywidget} ../widgets/cuestionario.mjs
{"modo":"frontera","titulo":"Todo lo que puede venir mal","etiqueta":"4 · La frontera","idea":"Cambia el archivo y mira lo que dice `leePreguntas`.",
"notas":{"inicio":"Está bien. Pulsa una de las averías, o cambia el texto a mano.","bien":"Pasa. Y ya tienes el cuestionario nuevo, listo para jugar.","mal":"No pasa, y dice por qué. Quien escribió las preguntas lo puede arreglar sin abrir el programa."},
"roturas":[{"nombre":"Sin una coma","de":"7 / 2 en TypeScript?\",","a":"7 / 2 en TypeScript?\"","nota":"No llega ni a ser JSON. Protesta `JSON.parse`, y en inglés: ese mensaje es del navegador."},{"nombre":"Mal escrito","de":"\"buena\": 3.5","a":"\"vuena\": 3.5","nota":"Una falta de ortografía. Sin la frontera, ninguna respuesta sería buena, y nadie sabría por qué."},{"nombre":"Fuera de la lista","de":"\"buena\": 2","a":"\"buena\": 3","nota":"Contaba desde 1. Es el despiste más fácil, y **el tipo no lo ve**: 3 es un número tan bueno como 2."},{"nombre":"Vacío","de":"{ \"texto\": \"¿Cuándo desaparecen los tipos?\",\n    \"opciones\": [\"Al escribirlos\", \"Antes de ejecutar\", \"Nunca\"],\n    \"buena\": 1 },\n  { \"texto\": \"¿Cuánto es 7 / 2 en TypeScript?\",\n    \"buena\": 3.5 },\n  { \"texto\": \"Un dato que llega de fuera, ¿qué tipo le pones?\",\n    \"opciones\": [\"any\", \"string\", \"unknown\"],\n    \"buena\": 2 }\n","a":"","nota":"Una lista vacía es JSON del bueno. Pero un cuestionario sin preguntas no se puede jugar."}]}
```

### 5 · El tablero

`pinta` recibe el estado y lo dibuja entero. Cuando alguien pulsa, no decide nada: avisa con `haz`.

```{literalinclude} ../programas/22-cuestionario/pinta.ts
:language: typescript
```

Los textos entran con `textContent`. Si alguien escribe una etiqueta de HTML en una pregunta, se verán las letras y nada más.

### 6 · Juntarlo

```{literalinclude} ../programas/22-cuestionario/principal.ts
:language: typescript
```

(`busca.ts` es el del capítulo 19.) Mira `haz`: son **evento → estado → pintar**, uno en cada línea. La cuarta es para quien no usa ratón. Al pintar se borra el botón que acababa de pulsar, y hay que llevarle al siguiente.

Este es el proyecto entero. ¿Quién importa a quién?

- `juego`, `preguntas` y `pinta` solo necesitan `tipos`. Entre ellos **no se conocen**.
- `principal` los conoce a todos, y casi no hace nada.

### 7 · Las pruebas

Como las reglas no saben nada de botones, se prueban sin abrir un navegador. Una partida entera es una lista de acciones:

```{literalinclude} ../programas/22-cuestionario/juego.test.ts
:language: typescript
```

`acciones.reduce(…)` empieza en `EMPIEZA` y va aplicando `siguiente`, una acción detrás de otra. Es el mismo `reduce` que sumaba notas. Aquí «suma» jugadas.

### 8 · Ponerlo en marcha

Una carpeta con todos los archivos, y dentro otra, `web`, con `preguntas.json` y esta página:

```{literalinclude} ../programas/22-cuestionario/web/index.html
:language: html
```

`aria-live` hace que un lector de pantalla diga en voz alta lo que va cambiando.

Hacen falta dos configuraciones, porque son dos trabajos. Para **mirar** todo, `tsconfig.json`:

```{literalinclude} ../programas/22-cuestionario/tsconfig.json
:language: json
```

Para **traducir** solo lo que va a la página, `tsconfig.web.json`. Empieza por copiar la otra, con `extends`:

```{literalinclude} ../programas/22-cuestionario/tsconfig.web.json
:language: json
```

Y en `package.json`, los botones:

```{literalinclude} ../programas/22-cuestionario/package.json
:language: json
```

Ya está todo. En orden:

```text
npm install -D typescript @types/node
npm run comprueba
npm run web
cd web
python3 -m http.server
```

Abre `http://localhost:8000`. Para enseñarlo a los demás basta con subir la carpeta `web` a cualquier sitio que sirva archivos, como GitHub Pages.

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Elm | Rust |
|---|---|---|---|
| Lo que puede pasar | Una unión con etiqueta | `type Msg = …` | `enum Accion { … }` |
| Las reglas | `siguiente(…, estado, accion)` | `update msg model` | `fn siguiente(estado, accion) -> Estado` |
| Si olvidas un caso | No compila, con `strict` y el tipo escrito | No compila | No compila |

Elm es un lenguaje pequeño, solo para páginas. Popularizó esta forma de organizarlas. En React se llama `useReducer`.
:::

## Conexiones

- El mapa es un **autómata**: unos estados, y unas flechas con nombre. Un semáforo, un ascensor y un cajero son lo mismo.
- `siguiente` es una función $f : E \times A \to E$. Jugar es aplicarla muchas veces, como en una sucesión recurrente: $e_{n+1} = f(e_n, a_n)$.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"haskell","ruta":"/capitulos/io","texto":"Las cuentas, por un lado. Lo que toca el mundo, por otro."},
{"libro":"r","ruta":"/capitulos/shiny","texto":"Una página que responde, hecha con R."}
]}
```

## La grieta

El cuestionario funciona, y lo que hay por dentro lo has visto gracias al mapa. Pero el mapa lo hemos hecho nosotros.

¿Y si quieres enseñar por dentro **tu** programa?

## Ejercicios

1. **Tus preguntas.** Escribe tres de tu asignatura en el visualizador del apartado 4. Que una sea de número.

2. **Una fase más.** Queremos una pantalla de bienvenida con el botón «Empezar». ¿Qué cambias en `tipos.ts`? ¿Quién protesta después?

3. **Saltar.** Añade la acción `salta`: pasa a la siguiente pregunta sin responder. ¿En qué archivos hay que tocar?

4. **Una prueba más.** Escribe la prueba que asegure que `otraVez` pone los aciertos a cero.

::::{div}
:class: afondo
5. **Con margen.** Si la buena es 0,333, responder `0,33` debería valer. ¿Dónde se cambia? ¿Y cuánto margen pondrías?

6. **Barajar.** Quieres que las preguntas salgan en otro orden cada vez. ¿Por qué **no** hay que hacerlo dentro de `siguiente`?
::::

## Solucionario

1. Si la frontera protesta, mira qué pregunta dice. Acuérdate de que `buena` cuenta desde 0.

2. `| { fase: "bienvenida" }` en `Estado`, y `| { tipo: "empieza" }` en `Accion`. Al guardar protestan `juego.ts`, porque `siguiente` ya no contesta a todas las acciones, y `pinta.ts`, porque en la bienvenida no hay `estado.numero`. El compilador te hace la lista de lo que falta.

3. En tres: `tipos.ts` (la acción), `juego.ts` (la regla) y `pinta.ts` (el botón). La regla es la de `sigue`, pero desde `preguntando`:

   ```typescript
   case "salta": {
     if (estado.fase !== "preguntando") return estado;
     const numero = estado.numero + 1;
     return numero < preguntas.length
       ? { ...estado, numero }
       : { fase: "final", aciertos: estado.aciertos };
   }
   ```

4. Una manera:

   ```typescript
   test("otra vez es empezar de cero", () => {
     assert.deepEqual(juega([di("París"), { tipo: "otraVez" }]), EMPIEZA);
   });
   ```

::::{div}
:class: afondo
5. Solo en `esBuena`, que es quien sabe qué es acertar: `Math.abs(n - pregunta.buena) <= 0.005`. Con ese margen, `0,33` vale y `0,3` no. Si cada pregunta necesita el suyo, el margen tiene que ir en el tipo `Pregunta`.

6. Porque dejaría de ser una función: con el mismo estado y la misma acción saldrían cosas distintas. Ni las pruebas ni la vuelta atrás funcionarían. Se baraja **una vez**, en `principal.ts`, antes de empezar.
::::
