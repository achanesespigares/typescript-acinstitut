---
title: "Uniones"
subtitle: ¿Esto o lo otro?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En una tienda hay camisetas de tres tallas: S, M y L. Alguien pide una XL.

El dependiente no la cobra y ya veremos. Dice: «De esa no hay».

## La pregunta

Hasta ahora, una etiqueta decía «aquí va un texto». Cualquier texto: `"M"`, `"XL"`, `"hola"`.

¿Se puede decir «aquí va **uno de estos tres**, y ninguno más»?

## La idea

La palabra es «o», y se escribe con una barra:

| Quieres decir | Se escribe |
|---|---|
| Una talla de estas tres | `"S" \| "M" \| "L"` |
| Un número o nada | `number \| undefined` |
| Un texto o una lista de textos | `string \| string[]` |

A eso se le llama **unión**. Cada posibilidad es una ficha en la mesa.

## Construcción

### 1 · Tres tallas

Un texto concreto, como `"S"`, también puede ser un tipo. Y con `type` le ponemos nombre al conjunto, para no repetirlo.

```{literalinclude} ../programas/05-uniones-1.ts
:language: typescript
```

:::{tip} Predice
En la línea 7, ¿qué tallas pueden llegar todavía?
:::

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-uniones-1.json","titulo":"Tres fichas","etiqueta":"1 · Una lista cerrada","idea":"Cada ficha es una talla posible. Compara lo que puede ser con lo que es.",
"notas":{
"4":"Puede ser cualquiera de las tres. Ninguna más.",
"5":"Aquí solo se entra con la `\"L\"`.",
"7":"La `\"L\"` ya se fue por la línea 5. Quedan dos."},
"corre":{
"1":"Un `type` es solo para el compilador. Al ejecutar no hace nada.","3":"Aquí solo se aprende la función.",
"10":"Primera llamada, con la `\"M\"`.","11":"Segunda, con la `\"L\"`.",
"4":["Ha llegado la `\"M\"`. ¿Es la L? No.","Ha llegado la `\"L\"`. ¿Es la L? Sí: entra."],
"5":"La L vale 12.","7":"Las demás, 10."}}
```

Han caído fichas al preguntar. Quédate con eso: es el capítulo siguiente entero.

Y otra ventaja, de las de cada día. Al escribir `precio("`, el editor te ofrece las tres tallas. No hay que recordarlas.

### 2 · La que no existe

:::{tip} Predice
Pedimos una XL. Si el programa llegara a ejecutarse, ¿cuánto cobraría?
:::

```{literalinclude} ../programas/05-uniones-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-uniones-2.json","titulo":"De esa no hay","etiqueta":"2 · Fuera de la lista","idea":"Primero, lo que dice el compilador. Después, «El programa corre»: lo que habría pasado sin él.","todo":true,"conError":true,
"notas":{"1":"Las tres tallas que existen.","3":"La función pide una de esas tres.","4":"Dentro, tres fichas.","5":"La L.","7":"La S o la M.","10":"Piden una `\"XL\"`. ¿Está en la lista?"},
"traduce":"`\"XL\"` no es ninguna de las tallas. No se puede pasar aquí.",
"corre":{"1":"Al ejecutar, el `type` no hace nada.","3":"Se aprende la función.","10":"Se pide una `\"XL\"`. Nadie lo impide.",
"4":"Mira las fichas: no es **ninguna** de las tres. ¿Es la L? No.",
"7":"Como no es la L, sale por aquí.","0":"Ha cobrado 10 € por una camiseta que no existe."}}
```

Sin el compilador, el programa no falla: cobra. Los errores que no hacen ruido son los peores.

### 3 · Un número o nada

En el capítulo anterior, `puesto` buscaba un nombre en una lista y prometía un número. Pero si el nombre no estaba, no tenía número que dar.

Ahora sabemos escribir esa promesa:

```{literalinclude} ../programas/05-uniones-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-uniones-3.json","titulo":"Puede que no esté","etiqueta":"3 · number | undefined","idea":"Seguimos solo `donde`, que guarda la respuesta.","variables":["donde"],"todo":true,
"notas":{
"1":"El cartel lo dice: un número, o `undefined`.","2":"Se mira la lista, uno a uno.","3":"¿Es este?","4":"Un número: cumple.","7":"`undefined`: también cumple.",
"10":"Se pregunta por Leo.",
"11":"`donde` puede ser las dos cosas. Quien llama está **obligado** a pensar en el «no está».",
"12":"Ya se ha preguntado: es un número, y se le puede sumar 1.",
"0":"Fuera del `if`, vuelven a ser dos."},
"corre":{
"1":"Se aprende la función.","10":"Busca a Leo.","2":"Empieza por el principio de la lista.",
"3":["¿`\"Ana\"` es Leo? No.","¿`\"Leo\"` es Leo? Sí."],"4":"Está en el puesto 1, contando desde el 0.",
"11":"`donde` vale 1. No es `undefined`: entra.","12":"Se le suma 1, para contar como las personas.","0":"Leo es el segundo."}}
```

Fíjate en la pregunta: `donde !== undefined`. Si fuera `if (donde)`, con Ana no escribiría nada. Ana está en el puesto **0**, y el 0 cuenta como «no». Lo veremos despacio en el capítulo que viene.

### 4 · Lo que tienen en común

Con una unión, sin preguntar, solo te dejan hacer lo que saben hacer **todas** las fichas.

Un texto tiene `length`. Una lista también.

:::{tip} Predice
Esto compila. Pero ¿da lo mismo `"Ana"` que `["Ana"]`?
:::

```{literalinclude} ../programas/05-uniones-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-uniones-4.json","titulo":"La misma palabra","etiqueta":"4 · Lo común","idea":"Las dos fichas tienen `length`. No quiere decir lo mismo en cada una.",
"notas":{"2":"Un texto o una lista: los dos tienen `length`. No hace falta preguntar."},
"corre":{"1":"Se aprende la función.","5":"Con un texto.","6":"Con una lista de un solo texto.",
"2":["En un texto, `length` son las **letras**: 3.","En una lista, `length` son los **elementos**: 1."]}}
```

El compilador acepta porque los dos tienen esa pieza. Que signifique lo mismo es cosa tuya.

Con `x.toUpperCase()` no habría dejado: las listas no saben hacerlo.

::::{div}
:class: afondo
### 5 · La talla que se vuelve texto

Esto parece que tiene que ir bien. Y no compila:

```{literalinclude} ../programas/05-uniones-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-uniones-5.json","titulo":"¿Qué tipo tiene pedido?","etiqueta":"5 · A fondo","idea":"La respuesta está en el tipo de `pedido`.","variables":["pedido"],
"notas":{"8":"Dice `talla: string`. No dice `\"M\"`."},
"traduce":"Un texto cualquiera no se puede pasar donde piden una talla."}
```

Los campos de un objeto se pueden cambiar. En la línea siguiente podrías escribir `pedido.talla = "hola"`. Por eso el compilador apunta `string`, y no `"M"`.

Con una constante suelta, `const talla = "M"`, sí apunta `"M"`: esa ya no cambia.

Dos arreglos:

- Decir lo que es: `const pedido: { talla: Talla } = { talla: "M" };`
- Decir que no se va a tocar: `const pedido = { talla: "M" } as const;`

El primero suele ser el mejor. Si te equivocas de talla, el error sale ahí mismo, y no tres líneas más abajo.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Una lista cerrada | `"S" \| "M" \| "L"` | `Literal["S", "M", "L"]` | `enum Talla { S, M, L }` |
| Un número o nada | `number \| undefined` | `int \| None` | `Option<usize>` |
| ¿Quién lo vigila? | `tsc`, antes | `mypy` o `pyright`, si los instalas | El compilador, antes |
| ¿Existe al ejecutar? | No: es un texto corriente | No: es un texto corriente | Sí, es un valor propio |
:::

## Conexiones

- En matemáticas es la unión de conjuntos, A ∪ B. Un tipo es un conjunto de valores, y `"S" | "M" | "L"` tiene exactamente tres.
- Por eso, sin preguntar, solo puedes usar lo que tienen en común: es lo que cumplen **todos** los elementos.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/capitulos/enum","texto":"La lista cerrada, con nombre propio."},
{"libro":"haskell","ruta":"/capitulos/maybe-either","texto":"«Un valor o nada», con Maybe."},
{"libro":"c","ruta":"/capitulos/struct","texto":"En C también hay union, pero es otra cosa: compartir el mismo trozo de memoria."}
]}
```

## La grieta

`largo` ha funcionado sin preguntar por pura suerte: las dos fichas tenían `length`.

Con `number | string` hay muy poco en común. Un texto se pasa a mayúsculas, un número se redondea, y casi nada sirve para los dos.

Hay que saber cuál es. Hay que preguntar.

## Ejercicios

1. **El semáforo.** Escribe el tipo `Luz`, con los tres colores. Escribe `puedoPasar(luz: Luz): boolean`.

2. **¿Compila?** Di cuáles de estas líneas acepta el compilador:

   ```typescript
   type Dado = 1 | 2 | 3 | 4 | 5 | 6;
   const a: Dado = 6;
   const b: Dado = 7;
   const c: number = a;
   const d: Dado = c;
   ```

3. **La nota que falta.** Escribe `nota(notas: number[], n: number)`, que devuelve la nota número `n`, o `undefined` si no hay tantas. ¿Qué pone el cartel?

4. **Sin preguntar.** Con `x: string | string[]`, ¿cuáles de estas deja hacer sin ningún `if`? `x.length`, `x.push("a")`, `x.includes("a")`, `x.toUpperCase()`.

::::{div}
:class: afondo
5. **El arreglo.** Escribe el programa del apartado 5 de las dos maneras. Con `as const`, ¿qué pasa si después haces `pedido.talla = "S"`?
::::

## Solucionario

1. El tipo, y la función:

   ```typescript
   type Luz = "rojo" | "ámbar" | "verde";

   function puedoPasar(luz: Luz): boolean {
     return luz === "verde";
   }
   ```

2. `a` y `c`, sí. `b`, no: el 7 no está en la lista. `d`, tampoco: `c` es un número cualquiera, aunque hoy valga 6. Un dado es un número; un número no siempre es un dado.
3. El cartel dice `number | undefined`:

   ```typescript
   function nota(notas: number[], n: number): number | undefined {
     if (n < 0 || n >= notas.length) {
       return undefined;
     }
     return notas[n];
   }
   ```

4. `length` e `includes`, que los tienen los dos. `push` es solo de las listas, y `toUpperCase`, solo de los textos. Y ojo con `includes`: en un texto busca un **trozo**, y en una lista, un elemento entero.

::::{div}
:class: afondo
5. Con `const pedido: { talla: Talla } = { talla: "M" }` o con `as const`, `precio(pedido.talla)` da 10. Con `as const`, cambiarlo después no compila: `Cannot assign to 'talla' because it is a read-only property.` Con la primera, `"S"` se puede poner, porque es una talla.
::::
