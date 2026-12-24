---
title: "Estrechar un tipo"
subtitle: ¿Qué puede haber en la caja?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

¿Has jugado a adivinar un personaje? Delante tienes un tablero con muchas caras, y vas preguntando.

«¿Lleva gafas?» No. Y tumbas todas las que llevan gafas.

No sabes quién es. Pero ya sabes quién **no** es, y cada pregunta deja menos fichas en pie.

## La pregunta

En el capítulo anterior aprendimos a decir «aquí puede venir un número **o** un texto». Eso está muy bien para quien llama a la función. Pero dentro, ¿qué haces con algo que no sabes lo que es?

Preguntar. Y lo bueno es que TypeScript **escucha las respuestas**.

## La idea

| En el juego | En TypeScript |
|---|---|
| Las caras del tablero | Los tipos posibles: `number \| string` |
| «¿Lleva gafas?» | `if (typeof precio === "string")` |
| Tumbar fichas | El tipo se **estrecha** |
| Queda una sola | Ya puedes usarla sin miedo |

El compilador juega a esto leyendo tu programa, sin ejecutarlo. En cada línea sabe qué fichas siguen en pie.

## Construcción

### 1 · Sin preguntar, no te deja

Una tienda guarda los precios de dos maneras. Los antiguos son números: `3.5`. Los que llegan del formulario son textos, y con coma: `"1,20"`.

Queremos una función que los convierta todos en número. Primer intento: cambiar la coma por un punto.

:::{tip} Predice
La función recibe un número o un texto. ¿Qué dirá el compilador de `precio.replace`?
:::

```{literalinclude} ../programas/06-estrechar-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-estrechar-1.json","titulo":"Dos fichas en pie","etiqueta":"1 · Sin preguntar","idea":"Cada ficha es algo que `precio` podría ser. Avanza un paso.",
"notas":{"2":"`precio` puede ser las dos cosas. El compilador no va a suponer nada."},
"traduce":"Solo los textos saben hacer `replace`. Y `precio` también puede ser un número."}
```

Con `"1,20"` habría funcionado. Pero el compilador no mira con qué la llamas hoy: mira **todo lo que podría llegar**.

### 2 · Preguntar

`typeof` dice de qué clase es un valor. Lo dice en un texto: `"string"`, `"number"`, `"boolean"`…

```{literalinclude} ../programas/06-estrechar-2.ts
:language: typescript
```

:::{tip} Predice
Dentro del `if` queda una ficha. ¿Y en la línea 6, fuera del `if`, donde nadie ha preguntado nada?
:::

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-estrechar-2.json","titulo":"Cada línea sabe una cosa","etiqueta":"2 · typeof","idea":"Primero, lo que sabe el compilador. Luego pulsa «El programa corre» y compáralo con lo que pasa de verdad.",
"notas":{
"2":"Todavía puede ser las dos cosas. Aquí se pregunta.",
"3":"Aquí solo se llega si era un texto. La ficha `number` cae, y `replace` ya se puede usar.",
"4":"`conPunto` sale de un `replace`, así que es un texto.",
"6":"Nadie ha preguntado si es un número. Pero si hubiera sido un texto, la función habría acabado en la línea 4. Solo queda `number`."},
"corre":{
"9":"Primera llamada, con un texto.","10":"Segunda llamada, con un número.",
"2":["Ha llegado `\"1,20\"`. ¿Es un texto? Sí: entra.","Ha llegado `3.5`. ¿Es un texto? No: se salta el bloque."],
"3":"Cambia la coma por un punto.","4":"`\"1.20\"` ya se puede convertir en número.","6":"Ya era un número. Se devuelve tal cual."}}
```

La línea 6 es la que más sorprende. El compilador ha seguido los caminos: por el del texto hay un `return`, y de ahí no se vuelve. Quien llega a la línea 6 viene del otro lado.

Fíjate también en la diferencia entre los dos botones. El compilador ve **lo que podría ser**. Al ejecutar hay **un valor**, y ya está.

### 3 · Tres fichas

Mandas un aviso. Puede ir a una persona, a varias o a nadie.

:::{tip} Predice
Activa «Predicción» en el visualizador y toca tú las fichas que caen en cada línea.
:::

```{literalinclude} ../programas/06-estrechar-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-estrechar-3.json","titulo":"Dos preguntas, tres fichas","etiqueta":"3 · Ir descartando","idea":"`string[]` se lee «una lista de textos».",
"notas":{
"2":"Tres posibilidades. Primera pregunta: ¿no hay nadie?",
"3":"Aquí solo se llega con `null`.",
"5":"`null` ya se fue por la línea 3. Quedan dos. Segunda pregunta: ¿es una lista?",
"6":"Es una lista, así que tiene `length`.",
"8":"Ni `null` ni lista. Solo puede ser un texto: una persona."},
"corre":{"11":"Primera llamada, con una lista de dos.","12":"Segunda llamada, con una sola persona.",
"2":["Llega una lista. ¿Es `null`? No.","Llega un texto. ¿Es `null`? No."],
"5":["¿Es una lista? Sí: entra.","¿Es una lista? No."],
"6":"Tiene dos elementos.","8":"Es un texto, una persona: 1."}}
```

Es una costumbre muy buena: quitarse los casos raros **al principio**, cada uno con su `return`, y dejar para el final el normal.

Para cada par de fichas hay una pregunta:

| ¿Qué quieres distinguir? | Pregunta |
|---|---|
| Texto, número, sí o no | `typeof x === "string"` |
| Que no haya nada | `x === null`, `x === undefined` |
| Una lista | `Array.isArray(x)` |
| Una fecha, un error… | `x instanceof Date` |

### 4 · El cero que se cuela

Una tienda enseña cuántas unidades quedan. A veces no lo sabe, y entonces llega `undefined`.

Hay quien pregunta «¿hay algo?» así, por ahorrar:

```{literalinclude} ../programas/06-estrechar-4.ts
:language: typescript
```

:::{tip} Predice
Hay tres llamadas: con `3`, con `undefined` y con `0`. ¿Qué escribirá la última?
:::

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-estrechar-4.json","titulo":"Una ficha que no cae","etiqueta":"4 · if (unidades)","idea":"Compila sin una queja. Pero mira bien la línea 5.",
"notas":{
"2":"Puede haber un número o nada.",
"3":"Aquí hay un número. Correcto.",
"5":"Mira: `number` **sigue en pie**. El compilador te está diciendo que hasta aquí también puede llegar un número. ¿Cuál?"},
"corre":{
"8":"Con 3 unidades.","9":"Sin saberlo.","10":"Con 0 unidades: está agotado.",
"2":["El 3 cuenta como «sí». Entra.","`undefined` cuenta como «no».","El 0 **también cuenta como «no»**."],
"3":"Quedan 3.",
"5":["No se sabe, y lo dice.","Se sabía perfectamente: quedan cero. Y ha dicho que no lo sabe."]}}
```

En un `if`, el `0`, el texto vacío `""`, `null` y `undefined` cuentan todos como «no». La tienda está agotada y dice «No lo sabemos».

El programa compila, porque no hay ningún error de tipos. Pero la pista estaba ahí: una ficha en pie donde no la esperabas.

El arreglo es preguntar lo que de verdad quieres saber: `if (unidades !== undefined)`.

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-estrechar-5.json","titulo":"La pregunta correcta","etiqueta":"4 · Arreglado","idea":"El mismo programa, con otra pregunta en la línea 2.",
"notas":{
"2":"La pregunta es otra: ¿es distinto de `undefined`?",
"3":"Un número, **incluido el 0**.",
"5":"Ahora sí: solo puede ser `undefined`."},
"corre":{
"3":["Quedan 3.","Quedan 0. Eso es lo que había que decir."],"5":"No se sabe, y lo dice.",
"8":"Con 3 unidades.","9":"Sin saberlo.","10":"Con 0 unidades.",
"2":["3 no es `undefined`. Entra.","Es `undefined`. No entra.","0 tampoco es `undefined`. Entra."]}}
```

### 5 · Probarlo en tu ordenador

Con Node 22.18 o posterior, un archivo `.ts` se ejecuta tal cual:

```text
node 06-estrechar-2.ts
```

Pero ojo: Node **no comprueba los tipos**. Los borra y ejecuta. El programa del apartado 1, el que no compila, con Node funciona y escribe `1.2`.

Para que el compilador lo lea, hay que pedírselo:

```text
npm install typescript
npx tsc --noEmit --strict 06-estrechar-1.ts
```

Lo más cómodo es un editor como VS Code, que lo hace mientras escribes. Pon el ratón encima de una variable y verás su tipo **en esa línea**: es lo mismo que enseñan estos visualizadores.

::::{div}
:class: afondo
### 6 · Cuando el compilador se fía

El compilador lee muy bien, pero no lo ve todo. Este programa compila sin una queja:

```{literalinclude} ../programas/06-estrechar-6.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-estrechar-6.json","titulo":"Lo que cree y lo que hay","etiqueta":"6 · A fondo","idea":"Compara la línea 9 en los dos modos.","variables":["caja.dulce"],
"notas":{
"3":"En la caja puede haber un dulce o nada.",
"4":"Dentro de la función, lo mismo.",
"7":"Aquí se pregunta.",
"8":"Hay un dulce, seguro. Y ahora se llama a una función.",
"9":"Sigue creyendo que hay un dulce. No ha mirado qué hace `meriendo`."},
"corre":{
"1":"Se guarda un dulce en la caja.","3":"Aquí solo se aprende la función. Todavía no se ejecuta.",
"7":"Hay un `\"turrón\"`. Entra.",
"8":"Llama a `meriendo`.",
"4":"Y `meriendo` se lo come.",
"9":"En la caja hay `null`. El programa se estrella."}}
```

Al llamar a una función, el compilador no revisa si te ha cambiado los objetos por detrás. Si desconfiara de todas, tendrías que volver a preguntar después de cada línea. Ha elegido fiarse.

Tú puedes no fiarte: guarda el dulce en una constante, `const dulce = caja.dulce`, y pregunta por ella. Una constante no la cambia nadie.

Hay otra manera de estrellarse, y es a propósito. `precio as string` quiere decir «calla, que yo sé que es un texto». El compilador se calla. Y si llega un `3.5`:

```text
TypeError: precio.replace is not a function
```

`as` no convierte nada ni comprueba nada. Antes de escribirlo, piensa si no te sirve una pregunta.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| «Una cosa u otra» | `number \| string` | `float \| str` | Un `enum` |
| Preguntar | `typeof precio === "string"` | `isinstance(precio, str)` | `match precio { … }` |
| Si no preguntas | No compila | Falla al ejecutar, o nunca te enteras | No compila |
| Quién lo vigila | `tsc`, antes | `mypy` o `pyright`, si los instalas | El compilador, antes |
:::

## Conexiones

- Es lo que haces en matemáticas al separar casos: «si x ≥ 0…, y si no…». En cada rama sabes algo más.
- Los visualizadores de este capítulo no saben nada de TypeScript. Le han preguntado al compilador, línea por línea, y enseñan lo que contestó.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/capitulos/option","texto":"Un valor que puede faltar, y que hay que abrir antes de usarlo."},
{"libro":"haskell","ruta":"/capitulos/maybe-either","texto":"Lo mismo, con Maybe: el tipo dice que puede no haber nada."},
{"libro":"python","ruta":"/capitulos/condicionales","texto":"Los if de siempre, en Python."}
]}
```

## La grieta

Todas estas fichas eran fáciles de distinguir: un texto no se parece a una lista.

Pero imagina tres maneras de pagar: con tarjeta, en efectivo o por el móvil. Las tres son objetos, con sus campos. `typeof` contesta `"object"` a las tres, y no tumba ninguna.

Hace falta que cada una lleve su nombre escrito.

## Ejercicios

1. **Tres letras.** ¿De qué tipo es `x` en A, en B y en C?

   ```typescript
   function f(x: number | string | boolean): void {
     if (typeof x === "number") {
       // A
     } else if (typeof x === "boolean") {
       // B
     } else {
       // C
     }
   }
   ```

2. **Arréglala.** El compilador dice `'texto' is possibly 'undefined'`. Si no hay texto, que devuelva `""`.

   ```typescript
   function grita(texto: string | undefined): string {
     return texto.toUpperCase() + "!";
   }
   ```

3. **¿Aquí también se cuela?** `if (nombre) { return "Hola, " + nombre; } return "Hola";`, con `nombre: string | null`. ¿Qué fichas quedan en pie en el último `return`? ¿Es un fallo, como el del cero?

4. **Siempre una lista.** Escribe `enLista`, que recibe `string | string[]` y devuelve siempre una lista. Con `"Ana"`, tiene que dar `["Ana"]`.

5. **¿De qué año?** Escribe `anyo`, que recibe `Date | number`. Si es una fecha, devuelve su año (`fecha.getFullYear()`). Si es un número, ya es el año.

6. **La pregunta justa.** ¿Qué preguntarías para distinguir estas parejas?
   - `number | boolean`
   - `string | undefined`
   - `number[] | number`

::::{div}
:class: afondo
7. **Salvar la merienda.** Cambia el programa del apartado 6 para que escriba `TURRÓN` y no se estrelle.

8. **Una pregunta con trampa.** `typeof null` da `"object"`: es un error de los primeros tiempos de JavaScript que ya no se puede arreglar. Si `x` es `string[] | null | number` y preguntas `typeof x === "object"`, ¿qué fichas quedan en pie dentro del `if`?
::::

## Solucionario

1. En A, `number`. En B, `boolean`. En C, `string`, por descarte.
2. Preguntando antes:

   ```typescript
   function grita(texto: string | undefined): string {
     if (texto === undefined) {
       return "";
     }
     return texto.toUpperCase() + "!";
   }
   ```

3. Quedan las dos: `string | null`. El texto que se cuela es el vacío, `""`. Aquí **no es un fallo**: a quien no ha escrito su nombre también quieres decirle «Hola». La ficha en pie es un aviso, no siempre un error. Lo importante es saber por qué está.
4. Con `Array.isArray`:

   ```typescript
   function enLista(para: string | string[]): string[] {
     if (Array.isArray(para)) {
       return para;
     }
     return [para];
   }
   ```

5. Con `instanceof`:

   ```typescript
   function anyo(fecha: Date | number): number {
     if (fecha instanceof Date) {
       return fecha.getFullYear();
     }
     return fecha;
   }
   ```

6. `typeof x === "number"`, `x === undefined` y `Array.isArray(x)`. También valen las contrarias, como `typeof x === "boolean"` en la primera.

::::{div}
:class: afondo
7. Guardando el dulce en una constante, antes de preguntar:

   ```typescript
   const dulce = caja.dulce;
   if (dulce !== null) {
     meriendo();
     console.log(dulce.toUpperCase());
   }
   ```

   La caja se queda vacía igual, pero tú tienes el texto guardado.

8. Dos: `string[]` y `null`. El compilador conoce la trampa y no tumba `null`. Falta otra pregunta: `x !== null`.
::::
