---
title: "Los tipos desaparecen"
subtitle: ¿Qué queda cuando el programa arranca?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Para levantar un edificio se ponen andamios. Sirven para no caerse, para llegar a todas partes y para que cada pared quede en su sitio.

El día de la inauguración no hay andamios. El edificio se sostiene solo.

## La pregunta

Llevamos trece capítulos poniendo tipos. El ordenador, al ejecutar, ¿los usa para algo?

## La idea

| En la obra | En TypeScript |
|---|---|
| Los andamios | Los tipos |
| Mientras se construye | Mientras escribes, y al pasar `tsc` |
| Quitar los andamios | **Borrar** los tipos |
| El edificio | JavaScript corriente |

Borrar, tal cual. Ni se traducen, ni se guardan en ningún sitio.

## Construcción

### 1 · Mirar cómo se van

Esto es lo que hace Node con tu archivo antes de ejecutarlo:

```{anywidget} ../widgets/borra.mjs
{"archivo":"datos/borrados/14-borrar-1.json","titulo":"Quitar los andamios","etiqueta":"1 · Borrar","idea":"En color, lo que solo existe para el compilador. Avanza y míralo caer.",
"notas":["Un programa con sus tipos. Lo que está en color no va a llegar a la ejecución.",
"El `type` entero. `Alumno` deja de existir.",
"Lo que pedía la función. Ahora `clase` puede ser cualquier cosa.",
"Lo que prometía devolver.",
"Que `suma` era un número. Lo sigue siendo, porque vale 0. Pero ya no lo pone en ninguna parte.",
"Y la etiqueta de la lista.",
"Lo que queda es JavaScript. Los huecos son de verdad: Node deja espacios, para que las líneas y las columnas no se muevan. Y funciona igual."]}
```

Por eso un programa de TypeScript va igual de rápido que el mismo en JavaScript: es el mismo.

Y por eso Node puede ejecutar un `.ts` sin tener ni idea de tipos. Tacha y sigue.

### 2 · Lo que callaste también se va

`as` y `!` son tipos: instrucciones para el compilador. También se borran.

:::{tip} Predice
Le decimos al compilador que la nota es un número. En el texto pone `"9"`, con comillas. ¿Qué escribirá?
:::

```{anywidget} ../widgets/borra.mjs
{"archivo":"datos/borrados/14-borrar-2.json","titulo":"Tres promesas menos","etiqueta":"2 · as y !","idea":"Fíjate en lo que **no** hay al final: ninguna comprobación.",
"notas":["El compilador está tranquilo. Le hemos dicho tres cosas, y se las ha creído.",
"«Tiene un nombre, y quizá una nota». Borrado.",
"«`nota` es un número». Borrado.",
"«Y seguro que está». Borrado también.",
"Ha escrito 91. Era un texto, y le ha pegado un 1 detrás. No queda nadie que pudiera avisar."]}
```

Es el «212» del capítulo 2, por otro camino. Allí el tipo daba la pista. Aquí la hemos tapado nosotros con el `as`.

### 3 · Por eso no se puede preguntar

Parece natural preguntar «¿esto es un `Alumno`?».

```{literalinclude} ../programas/14-borrar-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/14-borrar-3.json","titulo":"Preguntar por un fantasma","etiqueta":"3 · instanceof","idea":"`instanceof` se ejecuta. `Alumno`, para entonces, no existe.",
"notas":{"4":"`x` puede ser cualquier cosa. Y preguntamos si es un `Alumno`."},
"traduce":"`Alumno` es solo un tipo, y aquí hace falta algo que exista al ejecutar."}
```

Se puede preguntar por lo que **sí** está al ejecutar:

| Sigue ahí | Se ha borrado |
|---|---|
| `typeof x === "string"` | `type Alumno = …` |
| `Array.isArray(x)` | `: number`, `: string[]` |
| `"nota" in x` | `<T>` |
| `x.tipo === "tarjeta"` | `as`, `!`, `satisfies` |
| `x instanceof Date` | `keyof`, `Partial`… |

Mira la cuarta de la izquierda. La etiqueta de las uniones del capítulo 7 es **un campo de verdad**, y por eso sirve para preguntar.

Una clase, como `Date`, está en los dos lados: es un tipo y también existe al ejecutar.

::::{div}
:class: afondo
### 4 · Lo que no se puede tachar

Unas pocas cosas de TypeScript no son andamio: fabrican código. La más conocida es `enum`.

```typescript
enum Talla { S, M, L }
console.log(Talla.M);
```

`Talla` tiene que existir al ejecutar. No basta con tacharla, y Node se niega:

```text
SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode
```

`tsc` sí la traduce: escribe por ti un trozo de JavaScript que crea el objeto.

Para no llevarte sorpresas, hay una opción del compilador que prohíbe todo lo que no se pueda borrar: `erasableSyntaxOnly`. Y para una lista cerrada ya tienes algo mejor, del capítulo 11:

```typescript
const TALLAS = ["S", "M", "L"] as const;
type Talla = (typeof TALLAS)[number];
```

La lista existe al ejecutar. El tipo se borra. Cada cosa en su sitio.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Java |
|---|---|---|---|
| Los tipos, al ejecutar | Se han borrado | Están, pero nadie los mira | Están, y se comprueban |
| ¿Se puede preguntar «eres un Alumno»? | Con un `type`, no | `isinstance(x, Alumno)` | `x instanceof Alumno` |
| ¿Y «eres una lista de textos»? | No | No directamente | No: lo que va entre `< >` también se borra |
:::

## Conexiones

- En una demostración pasa lo mismo: las cuentas en sucio te llevan al resultado, y en el resultado no aparecen.
- Todos los visualizadores de este libro tienen dos botones: «El compilador lee» y «El programa corre». Ahora ya sabes por qué son **dos mundos**. Solo comparten el texto del programa.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/como-funciona-python","texto":"Qué hace Python con tu archivo antes de ejecutarlo."},
{"libro":"c","ruta":"/capitulos/compilar","texto":"En C, los tipos deciden cuántos bytes ocupa cada cosa."}
]}
```

## La grieta

Si al ejecutar no hay tipos, nadie comprueba nada.

Dentro de tu programa da igual: ya lo comprobó el compilador, línea por línea. Pero un programa recibe cosas **de fuera**. Un formulario, un archivo, otra web. Y eso el compilador no lo ha visto nunca.

## Ejercicios

1. **Tacha tú.** ¿Qué queda de esto?

   ```typescript
   type Punto = { x: number; y: number };
   function lejos(p: Punto, tope: number = 10): boolean {
     return p.x > tope || p.y > tope;
   }
   ```

2. **¿Se puede preguntar?** Di cuáles de estas preguntas funcionan al ejecutar: `typeof x === "number"`, `typeof x === "Alumno"`, `x instanceof Date`, `"radio" in x`.

3. **¿Qué escribe?** Compila sin quejas: `const n = "5" as unknown as number; console.log(n + n);`

::::{div}
:class: afondo
4. **Sin enum.** Cambia `enum Dia { Lunes, Martes }` por algo que se pueda borrar, sin perder la lista.
::::

## Solucionario

1. Desaparecen el `type`, `: Punto`, `: number` y `: boolean`. El `= 10` se queda: es un valor, no un tipo.

   ```javascript
   function lejos(p, tope = 10) {
     return p.x > tope || p.y > tope;
   }
   ```

2. Funcionan la primera, la tercera y la cuarta. La segunda ni compila: `typeof` nunca contesta `"Alumno"`. A cualquier ficha le llama `"object"`.
3. `55`. Son dos textos pegados. El doble `as` ha hecho callar al compilador, y al ejecutar no queda nada de él.

::::{div}
:class: afondo
4. Con una lista y su tipo:

   ```typescript
   const DIAS = ["lunes", "martes"] as const;
   type Dia = (typeof DIAS)[number];
   ```
::::
