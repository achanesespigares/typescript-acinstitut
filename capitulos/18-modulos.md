---
title: "Módulos"
subtitle: ¿Y si no cabe en un archivo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En una cocina ordenada cada cajón tiene lo suyo: los cubiertos, los trapos, las especias.

No vacías todos los cajones para freír un huevo. Abres el que necesitas y coges **una** cosa.

## La pregunta

Los programas crecen. Un archivo de dos mil líneas es un cajón donde está todo y no se encuentra nada.

¿Cómo se reparte? ¿Y cómo coge un archivo lo que hay en otro?

## La idea

| En la cocina | En TypeScript |
|---|---|
| Un cajón | Un archivo: un **módulo** |
| Lo que dejas que cojan otros | `export` |
| Coger una cosa de un cajón | `import { media } from "./notas.ts"` |
| Lo que hay en el fondo y no es de nadie | Lo que no lleva `export` |

Lo que no se exporta **no se ve** desde fuera. Se puede cambiar sin miedo a romper a nadie.

## Construcción

### 1 · Cuatro cajones

Este programa saca la media de una clase. Está repartido así:

| Archivo | Se ocupa de |
|---|---|
| `numeros.ts` | Redondear |
| `notas.ts` | Qué es un alumno, y la media |
| `textos.ts` | Cómo se escribe cada línea |
| `principal.ts` | Juntarlo todo |

:::{tip} Predice
Ejecutamos `node principal.ts`. ¿Qué archivo se ejecuta **primero**?
:::

```{anywidget} ../widgets/modulos.mjs
{"archivo":"datos/modulos/18-modulos-1.json","titulo":"Primero, lo que hace falta","etiqueta":"1 · import","idea":"Una flecha quiere decir «necesita a». La de puntos solo necesita un tipo.","alto":236,
"sitios":{"principal.ts":[180,12],"notas.ts":[80,96],"textos.ts":[280,96],"numeros.ts":[180,182]},
"notas":["Se abre `principal.ts`. Todavía no se ejecuta: primero se mira qué necesita. Dos archivos.",
"Se abre `notas.ts`, y también se mira qué necesita: `numeros.ts`.",
"`numeros.ts` no necesita a nadie.",
"Ahora, `textos.ts`. Necesita un tipo de `notas.ts`, y los tipos se borran: esa flecha **no cuenta**.",
"Y necesita `numeros.ts`. Ya está abierto. No se abre dos veces.",
"Están todos. Se empieza a ejecutar **por el fondo**: el que no necesita a nadie.",
"`notas.ts` ya tiene lo suyo.",
"`textos.ts`, también.",
"Y el último, el que habíamos pedido. Todo lo que necesita está listo.",
"Mira: `numeros.ts` lo usan dos, y se ha preparado **una sola vez**."]}
```

### 2 · El punto, la barra y el apellido

`"./notas.ts"` lleva tres cosas que se olvidan:

- El `./` quiere decir «en esta misma carpeta». Con `../` se sube una.
- El `.ts` del final hay que ponerlo. Sin él, Node no lo encuentra: `Cannot find module`.
- Sin punto ni barra, es de otro sitio: algo que **trae Node** o que **has instalado**.

```typescript
import { readFile } from "node:fs/promises";   // viene con Node
import { z } from "zod";                       // instalado con npm install zod
import { media } from "./notas.ts";            // tuyo
```

Lo que instalas se apunta en `package.json`. Las versiones exactas van en `package-lock.json`. Guarda los dos con tu proyecto: con ellos, otra persona escribe `npm ci` y tiene **lo mismo** que tú.

### 3 · Coger un tipo

`Alumno` es un tipo, y los tipos desaparecen. Mira la primera línea de `principal.ts`:

```typescript
import { media, type Alumno } from "./notas.ts";
```

Ese `type` avisa a Node: «esto bórralo también». Sin él, Node busca `Alumno` al ejecutar, y no está:

```text
SyntaxError: The requested module './notas.ts' does not provide an export named 'Alumno'
```

Si de un archivo solo quieres tipos, se pone delante de todo: `import type { Alumno } from …`.

¿Es fácil olvidarlo? Mucho. Hay una opción del compilador que te avisa: `verbatimModuleSyntax`. La pondremos en el capítulo 21.

### 4 · Cómo repartir

No hay una medida. Hay preguntas que ayudan:

- **¿Puedo decir de qué va en una frase, sin «y»?** «Las notas» vale. «Las notas y los colores», no.
- **¿Cambian a la vez?** Lo que cambia junto, junto.
- **¿Cuántas cosas exporta?** Cuantas menos, más libre eres de cambiar lo de dentro.

Y no tengas prisa. Empieza con un archivo. Cuando te cueste encontrar algo, abre otro cajón.

::::{div}
:class: afondo
### 5 · El pez que se muerde la cola

`menu.ts` necesita `precios.ts`. Y `precios.ts` necesita `menu.ts`. El compilador no se queja.

```{anywidget} ../widgets/modulos.mjs
{"archivo":"datos/modulos/18-modulos-2.json","titulo":"¿Quién empieza?","etiqueta":"5 · A fondo","idea":"Cada uno espera al otro.","alto":172,
"sitios":{"menu.ts":[180,14],"precios.ts":[180,112]},
"notas":["Se abre `menu.ts`. Necesita `precios.ts`.",
"Se abre `precios.ts`. Necesita `menu.ts`.",
"Que ya está abierto. No se vuelve a abrir, así que alguien tendrá que ir primero.",
"Le toca a `precios.ts`. Y en la línea 3 usa `moneda`, que está en un archivo que **aún no se ha ejecutado**.",
"No ha llegado a escribir nada."]}
```

El arreglo casi nunca es cambiar el orden. Es sacar lo que comparten, `moneda`, a un tercer cajón del que cojan los dos.

Un círculo solo de **tipos** no hace daño: al ejecutar, esas flechas no existen.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Un archivo | Un módulo | Un módulo | Un módulo, si lo declaras con `mod` |
| Dejar que lo cojan | `export` | Todo se puede coger | `pub` |
| Coger | `import { media } from "./notas.ts"` | `from notas import media` | `use notas::media;` |
| Esto es solo mío | No poner `export` | Un `_` delante, por costumbre | No poner `pub` |
:::

## Conexiones

- El dibujo de las flechas es un **grafo dirigido**. Si no tiene círculos, siempre se puede poner en fila de manera que cada uno vaya detrás de lo que necesita. A eso se le llama orden topológico, y es lo que has visto hacer a Node.
- Es el mismo problema que las asignaturas de una carrera con requisitos previos.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/modulos","texto":"Los módulos de Python, y lo que pasa al importarlos."},
{"libro":"go","ruta":"/capitulos/paquetes","texto":"En Go, un círculo de paquetes no compila."},
{"libro":"haskell","ruta":"/capitulos/modulos","texto":"Exportar solo lo que quieres que se vea."}
]}
```

## La grieta

Todo lo que hemos hecho hasta ahora escribe letras en una ventana negra.

La gente no usa ventanas negras. Usa botones.

## Ejercicios

1. **¿Quién va primero?** `a.ts` importa `b.ts` y `c.ts`, en ese orden. `b.ts` importa `d.ts`. `c.ts`, a nadie. ¿En qué orden se ejecutan?

2. **¿Qué falta?** `import { redondea } from "numeros";`, cuando `numeros.ts` está en la misma carpeta.

3. **Con `type` o sin él.** Di dónde hace falta: `import { Alumno, media } from "./notas.ts"; const a: Alumno = …; media([a]);`

4. **Reparte.** Tienes en un solo archivo: el tipo `Producto`, `precioConIva`, `dibujaBoton`, `leePedido`, `total` y `pintaCarrito`. ¿Cuántos cajones harías?

## Solucionario

1. `d`, `b`, `c` y `a`. Para poder con `a` hace falta `b`, y para poder con `b` hace falta `d`.
2. El `./` y el `.ts`: `"./numeros.ts"`. Tal como está, busca algo instalado que se llame `numeros`.
3. Solo en `Alumno`: `import { type Alumno, media } from "./notas.ts"`. `media` existe al ejecutar.
4. Una manera es tres. Las cuentas: `Producto`, `precioConIva` y `total`. La frontera: `leePedido`. Y lo que se ve: `dibujaBoton` y `pintaCarrito`. Hay otras. Fíjate en que las cuentas no necesitan saber nada de botones, y eso nos va a venir muy bien en el capítulo 20.
