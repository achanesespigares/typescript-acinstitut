---
title: "unknown y never"
subtitle: ¿Cualquier cosa, o ninguna?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} A fondo
Este capítulo se puede dejar para la segunda lectura. Lo que viene después se entiende sin él.
:::

## Punto de partida

Dos cajas.

En la primera pone «Contenido: desconocido». Puedes tenerla en las manos y pasarla. Pero antes de meterla en el horno, la abres.

La segunda no llega nunca. No existe la caja.

## La pregunta

En el capítulo 2 conocimos `any`: el bote pintado de negro que se deja hacer de todo. Era cómodo, y se estrellaba.

¿Hay una manera honrada de decir «no sé qué es»?

## La idea

Piensa en todas las fichas que hay en el mundo:

| Tipo | Fichas en pie | Qué te dejan hacer |
|---|---|---|
| `unknown` | Todas | Nada, hasta que preguntes |
| `never` | Ninguna | Aquí no se llega |
| `any` | No se mira | Todo, bajo tu responsabilidad |

## Construcción

### 1 · No sé qué es

:::{tip} Predice
Es el mismo programa que falló en el capítulo 2, con una palabra cambiada: `unknown` en vez de `any`. ¿Quién avisa ahora?
:::

```{literalinclude} ../programas/09-unknown-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-1.json","titulo":"La caja cerrada","etiqueta":"1 · unknown","idea":"Primero, el compilador. Después, lo que se ha evitado.","conError":true,"todo":true,
"notas":{"1":"Se guarda un 17, pero la etiqueta dice «desconocido».","2":"El compilador hace caso a la etiqueta: no sabe qué es."},
"traduce":"No se sabe qué es `dato`. Y a algo que no sabes qué es no le puedes pedir mayúsculas.",
"corre":{"1":"Se guarda el 17.","2":"Un número no sabe hacer mayúsculas."}}
```

Con `any`, el programa compilaba y fallaba al ejecutarlo. Con `unknown`, no compila. La misma ignorancia, pero dicha en voz alta.

### 2 · Abrirla

Se abre como siempre: preguntando.

```{literalinclude} ../programas/09-unknown-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-2.json","titulo":"De no saber nada a saber algo","etiqueta":"2 · Preguntar","idea":"Mira cómo cambia el tipo de `dato`.",
"notas":{
"2":"Cualquier cosa.","3":"Un texto: ya se puede usar `length`.",
"5":"Sigue diciendo `unknown`. Han quitado los textos, pero «todo menos los textos» no tiene nombre en TypeScript.",
"6":"Un número: ya se puede usar `toFixed`.","8":"Ni texto ni número. Seguimos sin saber."},
"corre":{"1":"Se aprende la función.","11":"Con un texto.","12":"Con un número.","13":"Con una lista.",
"2":["¿Texto? Sí.","¿Texto? No.","¿Texto? No."],"3":"Tres letras.",
"5":["¿Número? Sí.","¿Número? Tampoco."],"6":"Con un decimal.","8":"Es una lista, y nadie había preguntado por listas."}}
```

Es lo mismo que en el capítulo 6. Solo cambia que empiezas con todas las fichas del mundo.

### 3 · Dónde te lo encuentras

En dos sitios, sobre todo.

**Lo que viene de fuera.** `JSON.parse` convierte un texto en datos. ¿Qué datos? Depende del texto. El compilador no lo puede saber y, por razones de antigüedad, dice `any`. Escribir `: unknown` al recibirlo es una costumbre muy buena.

**Lo que se captura en un `catch`.** En JavaScript se puede lanzar cualquier cosa, no solo errores. Por eso `e` es `unknown`.

```{literalinclude} ../programas/09-unknown-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-5.json","titulo":"Dos desconocidos","etiqueta":"3 · JSON y catch","idea":"Al segundo texto le falta cerrar el corchete.","variables":["datos","e"],
"notas":{
"4":"`datos` es lo que haya en el texto. `typeof` se le puede preguntar a cualquiera.",
"6":"`e` es lo que se haya lanzado. No se sabe qué.",
"7":"Es un error de verdad, así que tiene `name`.","9":"No era un error. Raro, pero posible."},
"corre":{"1":"Se aprende la función.","13":"Un texto bien escrito.","14":"Otro, sin cerrar.",
"2":["Se intenta.","Se intenta."],"3":["Se lee el texto.","Se lee el texto… y no se entiende."],
"4":"Una lista. A las listas, `typeof` las llama `object`.",
"6":"Ha saltado al `catch`. ¿Es un error?","7":"Lo es: un `SyntaxError`."}}
```

Todavía no sabemos si `datos` es la lista de notas que esperábamos. Comprobar de verdad lo que llega de fuera es el capítulo 15.

### 4 · Ninguna ficha

Pregunta y pregunta, y al final no queda nadie en pie. Ese tipo tiene nombre: **`never`**.

`nunca` es una función que solo acepta `never`. Es decir: que no se puede llamar con nada.

:::{tip} Predice
¿Para qué querría alguien una función que no se puede llamar?
:::

```{literalinclude} ../programas/09-unknown-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-3.json","titulo":"No queda ninguna","etiqueta":"4 · never","idea":"Mira la línea 17.","variables":["talla"],
"notas":{
"8":"Tres tallas.","9":"La S.","11":"Quedan dos.","12":"La M.","14":"Queda una.","15":"La L.",
"17":"Todas atendidas: no queda ninguna. `talla` es `never`, y `nunca` la acepta."},
"corre":{"1":"El `type` no hace nada.","3":"Se aprende `nunca`.","7":"Se aprende `precio`.","20":"Con la `\"L\"`.",
"8":"¿S? No.","11":"¿M? No.","14":"¿L? Sí.","15":"12 €. A la línea 17 no ha llegado nadie."}}
```

### 5 · La alarma

Ahora la tienda trae la XL. Se añade al tipo, y nada más:

```{literalinclude} ../programas/09-unknown-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-4.json","titulo":"Alguien se ha quedado en pie","etiqueta":"5 · Falta un caso","idea":"Solo ha cambiado la línea 1.","variables":["talla"],
"notas":{
"8":"Ahora son cuatro.","9":"La S.","11":"Quedan tres.","12":"La M.","14":"Quedan dos.","15":"La L.",
"17":"Aquí tenía que no quedar nadie. Y está la `\"XL\"`."},
"traduce":"`\"XL\"` ha llegado a un sitio donde no podía llegar nadie."}
```

El error **nombra la que falta**. En el capítulo 7, el compilador decía «falta un `return`», y había que buscar cuál. Este dice `"XL"`.

Y sirve también en las funciones que no devuelven nada, donde el otro aviso no salta.

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| «No sé qué es» | `unknown` | `object` | Casi no hace falta: `Box<dyn Any>` |
| «No me lo mires» | `any` | `Any` | No hay |
| «Aquí no se llega» | `never` | `Never` (desde Python 3.11) | `!` |
| La alarma | Una función `nunca`, hecha por ti | `assert_never`, ya hecha | No hace falta: `match` ya obliga |
:::

## Conexiones

- Si un tipo es un conjunto de valores, `never` es el **conjunto vacío**, ∅, y `unknown` es el conjunto de todo.
- Por eso `string | never` es `string`: unir con el vacío no añade nada. Y `string | unknown` es `unknown`: ya estaba dentro.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/excepciones","texto":"Capturar un error, y saber cuál."},
{"libro":"rust","ruta":"/capitulos/enum","texto":"Cuando el lenguaje obliga a atender todos los casos."},
{"libro":"go","ruta":"/capitulos/errores","texto":"Otra manera: el error es un valor más que se devuelve."}
]}
```

## La grieta

Escribimos una función que da el primero de una lista. De cualquier lista:

```typescript
function primero(lista: unknown[]): unknown {
  return lista[0];
}
```

Funciona con todas. Pero le das una lista de **textos** y te devuelve un **desconocido**. Sabías lo que entraba, y al salir se ha perdido.

¿Cómo se dice «lo mismo que entró»? Con eso empieza la parte III.

## Ejercicios

1. **Con cuidado.** Escribe `enMayusculas(dato: unknown): string`. Si es un texto, en mayúsculas. Si no, `"?"`.

2. **¿Compila?** Con `let a: unknown = 5; let b: any = 5;`, di cuáles sí:

   ```typescript
   const c: number = a;
   const d: number = b;
   const e: unknown = "hola";
   const f: string = b;
   ```

3. **Uniones raras.** ¿Qué tipo es `number | never`? ¿Y `number | unknown`?

4. **La alarma en el recibo.** Pon la función `nunca` en el `default` del `switch` del capítulo 7, el del bono. ¿Qué ficha nombra el error?

5. **Una lista, ¿de qué?** Escribe `cuantos(dato: unknown): number`. Si es una lista, cuántos elementos tiene. Si es un texto, cuántas letras. Si no, 0.

## Solucionario

1. Preguntando:

   ```typescript
   function enMayusculas(dato: unknown): string {
     return typeof dato === "string" ? dato.toUpperCase() : "?";
   }
   ```

2. `d`, `e` y `f`, sí. `c`, no: nadie ha comprobado que `a` sea un número. Y mira `f`: `b` vale 5, y ha pasado por texto sin una queja. Eso es `any`.
3. `number` y `unknown`.
4. `Bono`. El `default` recibe lo que no ha caído en ningún `case`, y tenía que ser `never`:

   ```typescript
   default:
     return nunca(pago);
   ```

   Dice: `Argument of type 'Bono' is not assignable to parameter of type 'never'.`
5. Dos preguntas:

   ```typescript
   function cuantos(dato: unknown): number {
     if (Array.isArray(dato) || typeof dato === "string") {
       return dato.length;
     }
     return 0;
   }
   ```
