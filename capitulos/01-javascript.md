---
title: "Qué añade a JavaScript"
subtitle: ¿Y si alguien leyera tu programa antes que nadie?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Escribes un mensaje con prisa: «nos bemos a las ocho». Antes de que lo envíes, el móvil subraya una palabra.

No sabe adónde vas ni con quién. No te corrige la vida. Pero ha leído el mensaje antes que tu amigo, y te ha ahorrado el sofoco.

## La pregunta

JavaScript es el lenguaje de los navegadores. Es muy cómodo y muy callado: si te equivocas, a menudo sigue adelante como si nada.

¿Y si algo leyera el programa **antes** de ejecutarlo y subrayara lo que no cuadra?

## La idea

| Con el mensaje | Con el programa |
|---|---|
| Lo que escribes | JavaScript, y algún tipo |
| El corrector | El **compilador** de TypeScript |
| Una palabra subrayada | Un error, con su línea |
| El mensaje que llega | JavaScript, sin rastro del corrector |

TypeScript es JavaScript con dos cosas más: puedes decir **qué es cada dato**, y hay alguien que lo lee y lo comprueba.

## Construcción

### 1 · Un error que nadie ve

Una barra de pan cuesta 1,50 €. Queremos tres.

:::{tip} Predice
Hay una letra de menos en alguna parte. ¿Se parará el programa? ¿Qué escribirá?
:::

```{literalinclude} ../programas/01-javascript-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/01-javascript-1.json","titulo":"La letra que falta","etiqueta":"1 · Antes y después","idea":"Primero mira lo que dice el compilador. Luego pulsa «El programa corre» y mira qué habría pasado sin él.","todo":true,"conError":true,
"notas":{
"1":"El compilador empieza a leer.",
"2":"Ya sabe qué hay en `pan`: un `nombre`, que es un texto, y un `precio`, que es un número. Nadie se lo ha dicho: lo ha visto en la línea 1."},
"corre":{
"1":"Se guarda el pan.",
"2":"Se busca `preco`, y no existe. JavaScript no protesta: da `undefined`, que es «nada».",
"3":"Nada por 3 da `NaN`: *no es un número*.",
"0":"Ningún error. Solo un total absurdo, quizá en la pantalla de un cliente."},
"traduce":"En `pan` no hay ningún `preco`. ¿No querrás decir `precio`?"}
```

En JavaScript el programa funciona, y escribe `Total: NaN`. El compilador, en cambio, señala la palabra y hasta te propone la buena.

### 2 · Decir qué es cada dato

En la línea 1 no hizo falta decir nada: se veía. En una función no se ve. ¿Qué son `precio` y `cuantas`? Hay que decirlo.

```{literalinclude} ../programas/01-javascript-2.ts
:language: typescript
```

Se pone detrás del nombre, con dos puntos: `precio: number`. Y detrás del paréntesis, lo que devuelve.

A cambio, si alguien la usa mal, se entera al momento:

```{literalinclude} ../programas/01-javascript-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/01-javascript-3.json","titulo":"Un precio entre comillas","etiqueta":"2 · Los tipos","idea":"`\"1,50\"` lleva comillas: es un texto.","todo":true,"conError":true,
"notas":{
"1":"Una función que pide dos números y promete otro.",
"2":"Aquí dentro, los dos son números. Se pueden multiplicar.",
"5":"Alguien la llama. ¿Le da lo que pide?"},
"corre":{
"1":"Aquí solo se aprende la función. Todavía no se ejecuta.","5":"Se llama con un texto y un número.",
"2":"`\"1,50\"` por 3… La coma no la entiende.","0":"Otra vez `NaN`, y otra vez sin avisar."},
"traduce":"Le estás dando un texto (`string`) a una función que pide un número (`number`)."}
```

Fíjate en dónde está el subrayado: no en la función, que está bien, sino en **quien la llama mal**.

### 3 · Y después, desaparece

Un navegador no entiende de tipos. Por eso, al terminar, el compilador los borra. De la función del pan queda esto:

```text
function total(precio, cuantas) {
    return precio * cuantas;
}
console.log(total(1.5, 3));
```

Es JavaScript corriente. Los tipos no hacen el programa ni más rápido ni más lento. Son una ayuda **para ti**, mientras escribes.

Y tiene una consecuencia importante: cuando el programa corre, ya no hay nadie vigilando. La veremos en la parte IV.

### 4 · Probarlo

**Sin instalar nada**, en el [Playground de TypeScript](https://www.typescriptlang.org/play/): escribes a la izquierda y ves el JavaScript a la derecha.

**En tu ordenador**, instala [Node](https://nodejs.org), que ejecuta JavaScript fuera del navegador. Desde la versión 22.18 también ejecuta archivos `.ts`:

```text
node pan.ts
```

Ojo, que Node no comprueba los tipos: los borra y tira para delante. Para que lea el compilador:

```text
npm install typescript
npx tsc --noEmit --strict pan.ts
```

- `--noEmit`: solo léelo, no escribas ningún archivo.
- `--strict`: sé estricto. En TypeScript 7 ya viene puesto. Lo escribimos para que se vea, y porque en versiones anteriores no lo estaba.

Con un editor como VS Code no hace falta ni eso: subraya mientras escribes, como el móvil.

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Un campo que no existe | No compila | Error al llegar a esa línea | No compila |
| Decir que es un número | `precio: number` | `precio: float` | `precio: f64` |
| Quién lo comprueba | `tsc` | `mypy` o `pyright`, si los instalas | El compilador |
| Al ejecutar, los tipos… | Ya no están | Están, y nadie los mira | Ya no hacen falta |
:::

## Conexiones

- En física pasa igual con las unidades: si sumas metros y segundos, sabes que está mal **sin hacer la cuenta**.
- Un corrector no sabe si lo que dices es verdad. Un compilador, tampoco: si cobras el doble por error, no se entera.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/como-funciona-python","texto":"Cómo ejecuta Python tu programa, sin nadie que lo lea antes."},
{"libro":"rust","ruta":"/capitulos/compilar","texto":"Un compilador más estricto todavía."}
]}
```

## La grieta

En el primer programa nadie dijo que `precio` fuera un número. Y el compilador lo sabía.

¿Cómo? ¿Y cuándo hace falta decírselo?

## Ejercicios

1. **¿Lo subraya?** ¿Cuáles de estos errores vería el compilador antes de ejecutar?
   - `pan.precios`, cuando el campo se llama `precio`.
   - `10 / 0`.
   - Cobrar cuatro barras cuando el cliente pidió tres.

2. **Ponle tipos.** `saluda` recibe un nombre y un número de veces, y devuelve un texto.

   ```typescript
   function saluda(nombre, veces) {
     return ("Hola, " + nombre + ". ").repeat(veces);
   }
   ```

3. **Borra tú.** ¿Qué queda de esta función cuando el compilador quita los tipos?

   ```typescript
   function mitad(n: number): number {
     return n / 2;
   }
   ```

4. **Explica el NaN.** Un amigo ve `NaN €` en la página de una tienda. ¿Qué crees que ha pasado?

## Solucionario

1. Solo el primero. `10 / 0` es una división entre dos números, y JavaScript da `Infinity`. Y de las barras que pidió el cliente, el compilador no sabe nada.
2. Los dos datos y el resultado:

   ```typescript
   function saluda(nombre: string, veces: number): string {
     return ("Hola, " + nombre + ". ").repeat(veces);
   }
   ```

3. `function mitad(n) { return n / 2; }`. Solo se van los tipos.
4. Que alguien ha hecho cuentas con algo que no era un número: un campo mal escrito, un dato que no ha llegado o un texto con coma. Y nadie avisó.
