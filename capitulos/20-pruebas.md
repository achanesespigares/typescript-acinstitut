---
title: "Pruebas"
subtitle: ¿Cómo sé que sigue funcionando?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En casa hay un detector de humo. No hace nada en todo el año.

¿Cómo sabes que funciona? No basta con que esté callado: también está callado si no tiene pilas. Le acercas humo y miras si **pita**.

## La pregunta

El compilador comprueba que las piezas encajan. No comprueba que hagan lo que tú querías.

¿Quién mira eso? ¿Y cada vez que cambias algo?

## La idea

| Con el detector | Con el programa |
|---|---|
| Acercar humo | Llamar a la función con un dato |
| Tiene que pitar | Tiene que salir **esto** |
| Pita | La prueba falla: algo va mal |
| Está callado | La prueba pasa |
| Comprobar que tiene pilas | Romper el programa a propósito |

Una prueba es un programa pequeño que llama al tuyo y mira si contesta lo que debe.

## Construcción

### 1 · La primera prueba

Node trae lo necesario. Si el programa es `leeNota.ts`, las pruebas van en `leeNota.test.ts`, al lado:

```{literalinclude} ../programas/20-pruebas/leeNota.test.ts
:language: typescript
```

Cada una tiene un nombre que se lee como una frase, y un `assert.equal(lo que sale, lo que tenía que salir)`.

Se pasan todas de golpe:

```text
$ node --test
✔ entiende la coma
✔ el cero es una nota
✔ la casilla vacía no es un cero
✔ un texto no es una nota
✔ más de 10 no vale
```

Unas milésimas. Más rápido que probar a mano una sola.

### 2 · ¿Tiene pilas?

Todo en verde. ¿Quiere decir que está bien? O quizá las pruebas no miran nada.

Acerquemos humo. Vamos a **estropear** `leeNota` de cinco maneras, y a ver si alguien se entera.

:::{tip} Predice
Activa «Predicción». En cada versión, di qué prueba va a fallar. Después prueba «Con una sola prueba».
:::

```{anywidget} ../widgets/pruebas.mjs
{"archivo":"datos/pruebas/20-pruebas.json","titulo":"Romperlo a propósito","etiqueta":"2 · Cinco averías","idea":"En cada paso, una avería distinta. Los resultados son de Node.",
"notas":["La función buena. Pasa las cinco.",
"Ya no cambia la coma por un punto. `Number(\"7,5\")` da `NaN`.",
"Un `>=` que ahora es `>`. Una sola letra, y el cero deja de ser una nota.",
"Sin mirar si está vacía. `Number(\"  \")` da 0: quien no se ha presentado tiene un cero.",
"Sin tope. Un 11 pasa tan tranquilo.",
"Sin mirar nada. Fallan dos a la vez, y entre las dos cuentan lo que pasa."],
"solo":["La función buena, con la prueba que casi todo el mundo escribe primero.",
"Esta sí la caza. La prueba miraba justo la coma.",
"Se ha colado. Con `7,5` va perfecta.",
"También se ha colado.",
"Y esta.",
"Y esta. Cuatro averías de cinco, y todo en verde."]}
```

Con una sola prueba, cuatro averías pasan desapercibidas. No importa cuántas pruebas tienes: importa **qué averías cazarían**.

Es una costumbre muy sana. Cuando escribas una prueba, rompe un momento el programa y mira que se ponga en rojo. Una prueba que nunca has visto fallar es un detector sin pilas.

### 3 · Dónde mirar

Los fallos viven en los bordes. Para una nota de 0 a 10:

| Mira | Por ejemplo |
|---|---|
| Uno normal | `7,5` |
| Los dos bordes | `0` y `10` |
| Justo al otro lado | `-1` y `11` |
| Nada | `""`, una lista vacía |
| Lo que no toca | `diez` |

Y una más, la mejor de todas: **cada fallo que encuentres**. Antes de arreglarlo, escribe la prueba que lo enseña. Verás el rojo, lo arreglarás, y no volverá.

### 4 · Con cosas que tardan

Si la función es `async`, la prueba también:

```typescript
test("trae la nota de Ana", async () => {
  assert.equal(await pide("Ana", 10), 9);
});

test("si Leo no contesta, falla", async () => {
  await assert.rejects(pide("Leo", 10));
});
```

Con el `await` pasa lo mismo que en el capítulo 16. Si se te olvida en la segunda, la prueba acaba antes de saber si fallaba.

Para comparar objetos o listas, `assert.deepEqual`. Con `equal`, dos fichas iguales son dos fichas distintas: lo vimos en el capítulo 3.

### 5 · Lo fácil de probar

Probar `leeNota` ha sido fácil. Entra un texto y sale un número, sin botones ni servidores.

Probar la página del capítulo anterior es más difícil: hay que abrir un navegador y pulsar. Existen herramientas para eso, como Playwright. Son más lentas y más delicadas.

Así que conviene que lo difícil sea **poco**:

- Las cuentas y las decisiones, en funciones que no tocan la página. A esas, muchas pruebas.
- La página, lo más tonta posible: coge el evento, llama a la función y pinta.

Por eso repartíamos en cajones. Un programa difícil de probar suele ser un programa mal repartido.

::::{div}
:class: afondo
### 6 · Probar los tipos

Los tipos también pueden estar mal. Si `leeNota` devolviera `any`, todo compilaría y nada estaría protegido.

Se puede exigir que algo **no compile**:

```typescript
// @ts-expect-error · una nota puede faltar, y hay que mirarlo antes
const doble: number = leeNota("7") * 2;
```

Si la línea de abajo tiene un error, el compilador calla. Si un día **deja** de tenerlo, protesta: `Unused '@ts-expect-error' directive`.

Así están comprobados los «no compila» de este libro.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Viene con | Node: `node:test` | `unittest` | El propio lenguaje |
| Muy usadas | Vitest, Jest | `pytest` | `cargo test` |
| Una prueba | `test("…", () => { … })` | `def test_…():` | `#[test] fn …()` |
| Comparar | `assert.equal(a, b)` | `assert a == b` | `assert_eq!(a, b)` |
:::

## Conexiones

- Un ejemplo no demuestra un teorema, pero **un contraejemplo lo tumba**. Las pruebas no demuestran que el programa esté bien. Buscan el contraejemplo.
- Romper a propósito tiene nombre: *mutation testing*, o pruebas por mutación. Hay herramientas que hacen cientos de averías solas.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"haskell","ruta":"/capitulos/quickcheck","texto":"Pruebas que se inventan ellas los datos."},
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Probar y depurar, en Python."},
{"libro":"go","ruta":"/capitulos/pruebas","texto":"Las pruebas en Go, que vienen con el lenguaje."}
]}
```

## La grieta

Ya tienes dos vigilantes: el compilador, que mira que las piezas encajen, y las pruebas, que miran que hagan lo que toca.

Pero al compilador se le puede pedir que mire más. O menos. Tiene interruptores, y casi nadie los ha tocado nunca.

## Ejercicios

1. **Los bordes.** ¿Qué probarías en una función que dice si alguien puede votar, a partir de su edad?

2. **La sexta avería.** Cambia `n <= 10` por `n < 10`. ¿La cazan las cinco pruebas? ¿Qué falta?

3. **¿Qué prueba esto?** Pasa siempre. ¿Por qué no sirve?

   ```typescript
   test("la media funciona", () => {
     const m = media([]);
     assert.equal(m, m);
   });
   ```

4. **Primero el rojo.** Alguien avisa: con `"7.5 "`, con un espacio detrás, ¿funciona? Escribe la prueba y dilo sin mirar.

5. **Escribe tres.** Para `primero<T>(lista: T[]): T | undefined`, del capítulo 10.

## Solucionario

1. 17, 18 y 19, que están alrededor del borde. Después, 0, y algo que no toque, como −3.
2. No: siguen las cinco en verde. Falta el otro borde: `assert.equal(leeNota("10"), 10)`. Es la prueba que nos habíamos dejado, y la ha descubierto la avería.
3. Compara `m` consigo misma. Diga lo que diga `media`, siempre es igual. De hecho, `media([])` da `NaN`, y la prueba ni se entera: es un detector sin pilas.
4. Funciona. `Number("7.5 ")` quita los espacios de los lados. Aunque ya funcione, la prueba se queda: alguien lo ha preguntado, y mañana podría romperse.

   ```typescript
   test("no molesta un espacio detrás", () => {
     assert.equal(leeNota("7.5 "), 7.5);
   });
   ```

5. Una normal, una de un solo elemento y la vacía:

   ```typescript
   test("da el primero", () => { assert.equal(primero(["Ana", "Leo"]), "Ana"); });
   test("con uno solo, ese", () => { assert.equal(primero([7]), 7); });
   test("con la lista vacía, nada", () => { assert.equal(primero([]), undefined); });
   ```
