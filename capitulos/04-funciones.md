---
title: "Funciones"
subtitle: ¿Qué te doy y qué me das?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En una copistería hay un cartel: «Traiga el documento en PDF. Diga cuántas copias. Si no dice nada, en blanco y negro».

No sabes qué máquina usan. No te hace falta: sabes qué hay que dar y qué te van a devolver.

## La pregunta

Una función es un encargo con nombre. ¿Qué tiene que poner su cartel? ¿Y qué pasa si promete algo y no lo cumple?

## La idea

| En la copistería | En TypeScript |
|---|---|
| Lo que hay que traer | Los **parámetros**, con su tipo |
| «Si no dice nada…» | Un valor por defecto |
| Lo que te llevas | El tipo que devuelve |
| El cartel entero | La **firma** de la función |

## Construcción

### 1 · El cartel

El IVA suele ser del 21 %. Suele.

```{literalinclude} ../programas/04-funciones-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/04-funciones-1.json","titulo":"Con IVA","etiqueta":"1 · Parámetros","idea":"`iva` tiene un valor por defecto: 21.","todo":true,
"notas":{
"1":"El cartel: pide un número, y otro si quieres. Devuelve un número.",
"2":"Dentro, los dos son `number` seguro. Si no dan `iva`, vale 21.",
"3":"`extra` sale de una cuenta: otro número.",
"6":"Una llamada con un dato. Vale.","7":"Y otra con dos. También.","0":"Las dos cumplen el cartel."},
"corre":{
"1":"Aquí solo se aprende la función.","6":"Primera llamada: solo la base.","7":"Segunda: el pan lleva un 4 %.",
"2":["Nadie ha dicho el IVA: 21.","Esta vez, 4."],"3":["El 21 % de 100 es 21.","El 4 % de 100 es 4."]}}
```

El cartel se comprueba por los dos lados. A quien llama:

| Escribes | Te dice |
|---|---|
| `conIva("100")` | Que ahí va un número, y no un texto |
| `conIva()` | Que esperaba uno o dos datos, y no hay ninguno |
| `conIva(1, 2, 3)` | Que sobra uno |

Y a quien la escribe. Eso es lo siguiente.

### 2 · Prometer y no cumplir

Esta función busca un nombre y dice en qué puesto está. Promete un número.

:::{tip} Predice
¿Hay algún caso en el que no devuelva nada?
:::

```{literalinclude} ../programas/04-funciones-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/04-funciones-2.json","titulo":"Un camino sin salida","etiqueta":"2 · La promesa","idea":"Lo subrayado es la promesa: `number`.","todo":true,"conError":true,
"notas":{"1":"Promete devolver un número. El compilador recorre todos los caminos para ver si es verdad."},
"corre":{
"1":"Aquí solo se aprende la función.","9":"Se busca a Eva, que no está.",
"2":"Empieza el bucle.","3":["Sitio 0: es Ana.","Sitio 1: es Leo. Y ya no hay más."],
"0":"La función ha llegado al final sin decir nada, y eso es `undefined`."},
"traduce":"Hay un camino que llega al final sin ningún `return`, y prometiste devolver siempre un número."}
```

Tiene razón: si el nombre no está, el bucle se acaba y no se devuelve nada. Nosotros no habíamos pensado en ese caso. Él, sí.

¿Qué debería devolver? Se podría decir «un número **o** nada», y es lo más honrado. Lo haremos en el capítulo siguiente.

Por eso conviene escribir lo que devuelve una función, aunque el compilador sepa deducirlo: así comprueba que **haces lo que querías**, y no solo lo que has escrito.

Si no devuelve nada, porque solo hace algo, se pone **`void`**.

### 3 · Funciones pequeñas

Hay encargos tan cortos que no merecen ni nombre. «Súmale uno a cada nota.» Para eso está la flecha, `=>`.

:::{tip} Predice
A `n` nadie le ha puesto tipo. ¿Lo sabrá el compilador?
:::

```{literalinclude} ../programas/04-funciones-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/04-funciones-3.json","titulo":"Una nota detrás de otra","etiqueta":"3 · La flecha","idea":"`map` hace lo mismo con cada elemento. `filter` se queda con los que cumplen.","todo":true,
"notas":{
"1":"Una lista de notas.",
"2":"`map` recibe **una función** y la usa con cada nota.",
"3":"`n` es un `number`. Si la lista es de números, a la función le llegarán números.",
"5":"Lo que sale es otra lista. La de antes sigue igual.",
"6":"`filter` también da una lista del mismo tipo.",
"0":"Ni un solo tipo escrito, y los sabe todos."},
"corre":{
"1":"Tres notas.","2":"Empieza `map`.",
"3":["La primera: 9. Devuelve 10.","La segunda: 4. Devuelve 5.","La tercera: 7. Devuelve 8."],
"5":"Ya están las tres. Ahora, `filter`: las que llegan a 5.","6":"De las originales, solo el 9 y el 7."}}
```

`(n) => n >= 5` es la forma corta: recibe `n` y devuelve si llega a 5. Sin llaves, no hace falta `return`.

Los bucles del capítulo anterior se pueden escribir así:

| Quieres | Se escribe |
|---|---|
| Hacer algo con cada uno | `lista.map((x) => …)` |
| Quedarte con algunos | `lista.filter((x) => …)` |
| Encontrar el primero que cumpla | `lista.find((x) => …)` |
| Saber si hay alguno | `lista.some((x) => …)` |

::::{div}
:class: afondo
### 4 · Una función es un dato más

En `map` hemos dado una función como quien da un número. Las tuyas también pueden pedirlas. El tipo de una función es su cartel: `(n: number) => void`.

```{literalinclude} ../programas/04-funciones-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/04-funciones-4.json","titulo":"Haz esto tres veces","etiqueta":"4 · A fondo","idea":"`repite` no sabe qué va a hacer. Solo sabe cuántas veces.","todo":true,
"notas":{
"1":"Pide un número y una función.",
"2":"`haz` es una función que recibe un número y no devuelve nada.",
"3":"Se la llama como a cualquier otra.",
"7":"Aquí se le da una función escrita al momento.",
"8":"`n` es un `number`: lo dice el cartel de `repite`.","0":"Todo encaja."},
"corre":{
"1":"Aquí solo se aprende la función.","7":"Se llama, con un 3 y una función.","2":"Empieza el bucle.",
"3":["Vuelta 1: llama a `haz`.","Vuelta 2.","Vuelta 3."],"8":["Y aquí se ejecuta lo que le dimos.","Otra vez.","Y la última."]}}
```

En una página web es el pan de cada día: «cuando alguien pulse este botón, haz esto». «Esto» es una función.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| El cartel | `(base: number): number` | `(base: float) -> float` | `(base: f64) -> f64` |
| Valor por defecto | `iva: number = 21` | `iva: float = 21` | No hay |
| Función corta | `(n) => n + 1` | `lambda n: n + 1` | `\|n\| n + 1` |
| Olvidar un `return` | No compila | Devuelve `None`, sin avisar | No compila |
:::

## Conexiones

- En matemáticas, f: ℝ → ℝ es el cartel, y f(x) = x² es lo de dentro. Con saber lo primero ya puedes usarla.
- Un buen cartel es media explicación. Si cuesta escribirlo, quizá la función hace demasiadas cosas.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/funciones","texto":"Lo mismo, sin nadie que compruebe el cartel."},
{"libro":"haskell","ruta":"/capitulos/maybe-either","texto":"Un lenguaje donde «puede no haber nada» va siempre en el cartel."},
{"libro":"mojo","ruta":"/capitulos/funciones","texto":"Además, el cartel dice si la función puede fallar."}
]}
```

## La grieta

`puesto` busca un nombre. Si está, devuelve un número. Si no está, no debería devolver un número cualquiera: debería decir que no está.

Un número **o** nada. Nos falta esa «o».

## Ejercicios

1. **El área.** Escribe `area(base, altura)`. Si no dan la altura, es un cuadrado.

2. **La nota más alta.** Escribe `mayor`, que recibe una lista de números y devuelve el más grande. ¿Qué pasa si la lista está vacía? ¿Avisa el compilador?

3. **¿Qué dice el cartel?** Lee sin mirar dentro: `function reparte(total: number, entre: number = 2): number[]`. ¿Qué hay que darle? ¿Qué devuelve?

4. **Con flechas.** Con `const nombres = ["Ana", "Leonor", "Pau"]`, saca en una línea:
   - Cuántas letras tiene cada uno.
   - Los que tienen más de tres.

::::{div}
:class: afondo
5. **Dos veces.** Escribe `dosVeces(f, x)`, que aplica `f` a `x` y luego otra vez al resultado. Con «multiplicar por 3» y un 2 tiene que dar 18.
::::

## Solucionario

1. El valor por defecto puede ser otro parámetro:

   ```typescript
   function area(base: number, altura: number = base): number {
     return base * altura;
   }
   ```

2. Se empieza por la primera y se compara:

   ```typescript
   function mayor(notas: number[]): number {
     let mejor = notas[0];
     for (const n of notas) {
       if (n > mejor) {
         mejor = n;
       }
     }
     return mejor;
   }
   ```

   Con la lista vacía devuelve `undefined`, y **no avisa**: es la mentira pequeña del capítulo 3. `notas[0]` dice que es un número aunque no haya nada.
3. Un número, y otro si quieres (si no, 2). Devuelve una lista de números. No sabemos cómo reparte, pero sí cómo usarla.
4. `nombres.map((n) => n.length)` da `[3, 6, 3]`. `nombres.filter((n) => n.length > 3)` da `["Leonor"]`.

::::{div}
:class: afondo
5. El tipo de `f` es su cartel:

   ```typescript
   function dosVeces(f: (n: number) => number, x: number): number {
     return f(f(x));
   }
   ```

   `dosVeces((n) => n * 3, 2)`: primero 6, después 18.
::::
