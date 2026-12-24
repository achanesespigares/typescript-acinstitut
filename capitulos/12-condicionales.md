---
title: "Tipos condicionales"
subtitle: ¿Y si depende de lo que entre?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} A fondo
Este capítulo se puede dejar para la segunda lectura. Lo usarás más para **leer** tipos de otros que para escribirlos.
:::

## Punto de partida

Una máquina clasifica naranjas. Tiene una sola regla: «¿pasa por este agujero? Al zumo. ¿No? A la caja».

Echas un saco entero. La máquina las mira **de una en una**.

## La pregunta

Tenemos `string | number | null | undefined` y queremos quitar los huecos. No de un tipo concreto: de cualquiera.

¿Se puede preguntar dentro de un tipo?

## La idea

| En la máquina | En TypeScript |
|---|---|
| ¿Pasa por el agujero? | `T extends null` |
| Al zumo | `? never` |
| A la caja | `: T` |
| El saco | Una unión |

Tiene la misma forma que el `? :` que ya usas con valores: pregunta, sí, no. Pero esto lo resuelve el compilador, y al ejecutar no queda nada.

## Construcción

### 1 · Quitar los huecos

`T extends null | undefined` se lee «¿`T` cabe en `null | undefined`?».

```{literalinclude} ../programas/12-condicionales-1.ts
:language: typescript
```

:::{tip} Predice
Activa «Predicción». ¿Qué sale con cada una de las cuatro?
:::

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/12-condicionales-1.json","titulo":"De una en una","etiqueta":"1 · Pregunta","idea":"En la regla se marca la rama por la que sale cada pieza.",
"notas":{"0":"Cuatro piezas en el saco.",
"1":"Un texto no cabe en `null | undefined`. Sale por el «no»: se queda como estaba.",
"2":"Un número, tampoco.",
"3":"`null` sí cabe. Sale `never`: ninguna ficha.",
"4":"Y `undefined`, también.",
"fin":"Se juntan las que quedan. Unir con `never` no añade nada, así que **desaparecen**."}}
```

Esta es la gracia de `never` que quedó pendiente en el capítulo 9: en una unión, es la manera de **borrar**.

TypeScript ya trae una que hace esto, `NonNullable`.

### 2 · Quedarse con unas cuantas

En un chat hay cuatro clases de mensaje. Queremos solo las que llevan texto.

```{literalinclude} ../programas/12-condicionales-2.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/12-condicionales-2.json","titulo":"Las que tienen texto","etiqueta":"2 · Filtrar","idea":"`U` es `{ texto: string }`. «Cabe» quiere decir «como mínimo, tiene eso».",
"notas":{"0":"Cuatro clases de mensaje.",
"1":"Quien entra no dice nada. Fuera.",
"2":"Tiene `texto`. Se queda.",
"3":"Una foto con su pie: también tiene `texto`. Que además tenga `ancho` no molesta.",
"4":"Quien sale tampoco escribe.",
"fin":"Dos. Y si mañana hay audios con texto, entrarán solos."}}
```

También viene hecha: se llama `Extract`. La contraria, `Exclude`, quita las que caben.

### 3 · Mirar dentro

La pregunta puede llevar un hueco. `infer X` quiere decir: «si encaja, **dime qué hay aquí**, y llámalo X».

```{literalinclude} ../programas/12-condicionales-3.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/12-condicionales-3.json","titulo":"¿Qué hay en la lista?","etiqueta":"3 · infer","idea":"La pregunta es: ¿eres una lista de algo? ¿De qué?","trampas":["never"],
"notas":{"0":"Tres tipos sueltos, uno detrás de otro.",
"1":"Es una lista. Lo que hay dentro son textos: `X` es `string`.",
"2":"Una lista de listas. Se quita **una** capa, y queda una lista.",
"3":"No es una lista. Sale tal cual."}}
```

Con la misma idea se saca lo que devuelve una función. Es, casi letra por letra, el `ReturnType` del capítulo anterior:

```typescript
type Devuelve<F> = F extends (...datos: never[]) => infer R ? R : never;
```

«¿Eres una función? ¿Y qué devuelves?»

### 4 · La trampa del saco

Queremos una lista donde quepan textos y números, mezclados. Esto parece que vale:

:::{tip} Predice
¿Es lo mismo «una lista de textos y números» que «una lista de textos, o una lista de números»?
:::

```{literalinclude} ../programas/12-condicionales-4.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/12-condicionales-4.json","titulo":"Dos listas, no una","etiqueta":"4 · Se reparte","idea":"La pregunta es trivial: todo cabe en `unknown`. Lo importante es que pasan **de una en una**.","trampas":["(string | number)[]"],
"notas":{"0":"Una unión de dos.",
"1":"Entra `string`, sola. Sale una lista de textos.",
"2":"Entra `number`, sola. Sale una lista de números.",
"fin":"O una cosa o la otra. `[\"Ana\", 9]` no es ninguna de las dos, y **no compila**."}}
```

Para que el saco entre entero, se envuelven los dos lados en corchetes:

```typescript
type Lista<T> = [T] extends [unknown] ? T[] : never;
```

Ahora da `(string | number)[]`. Es raro de ver, pero cuando leas unos corchetes así en el código de otro, ya sabes qué hacen: que no se reparta.

:::{admonition} La misma idea en otros sitios
:class: seealso
| | Se decide con tipos | Cuándo |
|---|---|---|
| TypeScript | `T extends U ? A : B` | Al compilar |
| C++ | `std::conditional_t<cond, A, B>` | Al compilar |
| Python | No hay: se usa `@overload`, caso a caso | Lo mira `mypy` o `pyright` |
:::

## Conexiones

- Es una función **definida a trozos**: «si x < 0, esto; si no, lo otro». Solo que aquí x es un tipo.
- Y pasar una unión pieza a pieza es la propiedad **distributiva**: *f*(A ∪ B) = *f*(A) ∪ *f*(B).

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"cpp","ruta":"/capitulos/conceptos","texto":"Otra manera de preguntarle cosas a un tipo."},
{"libro":"haskell","ruta":"/capitulos/map-filter","texto":"Filtrar una lista: lo mismo, con valores."}
]}
```

## La grieta

Hemos pasado las piezas de una **unión** de una en una.

Un objeto también tiene piezas: sus campos. `Partial` ponía una interrogación en cada uno. ¿Cómo se dice «para cada campo»?

## Ejercicios

1. **A mano.** ¿Qué sale? `SinNada<string | null>`, `SinNada<null>`, `SinNada<boolean>`.

2. **La contraria.** Escribe `Menos<T, U>`, que quita de `T` lo que cabe en `U`. ¿Qué da `Menos<"S" | "M" | "L", "M">`?

3. **Dentro de la caja.** En el capítulo 10 había una `Respuesta<T>`. Escribe `Valor<R>`, que saca la `T`: `Valor<Respuesta<number>>` tiene que ser `number`.

4. **Dos, no uno.** Con la `Lista` del apartado 4, la que reparte, ¿qué da `Lista<boolean>`? Pista: `boolean` es una unión.

## Solucionario

1. `string`; `never`, porque no queda nada; y `boolean`, que no tiene huecos que quitar.
2. Es `Solo`, con las ramas cambiadas. Da `"S" | "L"`:

   ```typescript
   type Menos<T, U> = T extends U ? never : T;
   ```

3. Preguntando por la forma de la respuesta buena:

   ```typescript
   type Valor<R> = R extends { ok: true; valor: infer X } ? X : never;
   ```

   `Respuesta<number>` es una unión de dos. La buena da `number`, la mala da `never`, y queda `number`.
4. `false[] | true[]`. `boolean` es `true | false`, y pasan por separado. Una lista con los dos no valdría.
