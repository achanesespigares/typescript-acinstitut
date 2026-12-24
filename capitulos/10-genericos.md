---
title: "Genéricos"
subtitle: ¿Cómo se dice «lo mismo que entró»?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

El guardarropa de un teatro. Dejas un abrigo y te devuelven un abrigo. Dejas un paraguas y te devuelven un paraguas.

El guardarropa no sabe nada de abrigos ni de paraguas. Solo promete una cosa: **sale lo mismo que entró**.

## La pregunta

Queremos una función que dé el primero de una lista. De cualquier lista: de textos, de números, de alumnos.

¿Qué pone el cartel, si no sabemos qué nos van a traer?

## La idea

Se deja un **hueco con nombre**. Suele llamarse `T`, de *tipo*.

| En el guardarropa | En TypeScript |
|---|---|
| «Traiga lo que traiga…» | `<T>` |
| «…una percha llena de eso…» | `lista: T[]` |
| «…y se lleva uno» | devuelve `T` |
| Hoy han traído abrigos | `T` es `string` |

El hueco se rellena solo, **en cada llamada**. A una función así se le llama **genérica**.

## Construcción

### 1 · Sin hueco, se pierde

Con lo que sabemos hasta ahora, «cualquier cosa» se escribe `unknown`.

:::{tip} Predice
Le damos una lista de nombres. ¿De qué tipo cree el compilador que es el primero?
:::

```{literalinclude} ../programas/10-genericos-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/10-genericos-1.json","titulo":"Entra un texto, sale un desconocido","etiqueta":"1 · Sin hueco","idea":"Seguimos solo `nombre`.","variables":["nombre"],"todo":true,"conError":true,
"notas":{"1":"Acepta cualquier lista. Y promete… algo.","2":"Sabe que es una lista, y nada más.","5":"Entran textos. Lo sabemos nosotros, y lo sabe el compilador.","6":"Pero `nombre` ha salido como `unknown`. Se ha perdido por el camino."},
"traduce":"`nombre` es un desconocido. Hay que preguntar antes de usarlo.",
"corre":{"1":"Se aprende la función.","5":"Se le da la lista.","2":"Devuelve el primero.","6":"Es un texto, claro que lo es.","0":"Funcionaba. Pero el cartel decía tan poco que el compilador no podía fiarse."}}
```

### 2 · Un hueco con nombre

`<T>` abre el hueco. Después, `T` se usa como un tipo cualquiera.

```{literalinclude} ../programas/10-genericos-2.ts
:language: typescript
```

:::{tip} Predice
Hay tres llamadas. Activa «Predicción» y di qué devuelve cada una.
:::

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/10-genericos-2.json","titulo":"El hueco se rellena solo","etiqueta":"2 · <T>","idea":"La regla no cambia. Lo que cambia es lo que hay en `T`.","trampas":["unknown"],
"notas":{"0":"Una función y tres llamadas. En cada una, el compilador mira la lista y rellena `T`.",
"1":"Es una lista de textos, así que `T` es `string`. Devuelve un texto, o nada si la lista está vacía.",
"2":"Una lista de números: `T` es `number`.",
"3":"Una lista de fichas: `T` es la ficha entera, con sus campos."}}
```

No hemos escrito `T` en ninguna llamada. El compilador lo **deduce** de lo que le das.

El `| undefined` es por la lista vacía. Es la sinceridad que le pedíamos a `notas[9]` en el capítulo 3.

### 3 · Dos huecos

A veces entra una cosa y sale otra. Esta función recorre una lista y le aplica a cada elemento lo que tú digas:

```{literalinclude} ../programas/10-genericos-3.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/10-genericos-3.json","titulo":"T entra, R sale","etiqueta":"3 · Dos huecos","idea":"`T` sale de la lista. `R` sale de lo que devuelve tu función.",
"notas":{"0":"`f` recibe un `T` y da un `R`. Al final hay una lista de `R`.",
"1":"Entran textos. La función da su largo: un número.",
"2":"Entran números. Compararlos da sí o no.",
"3":"Entran números y salen textos."}}
```

Fíjate en `(n) => n.length`. No hemos dicho qué es `n`. Como `T` ya es `string`, `n` es un texto, y el editor te ofrece `length`.

Y ya conocías esta función: es `map`, la del capítulo 4. Si pones el ratón encima de un `map` en tu editor, verás su cartel, con sus huecos.

### 4 · Cualquiera, pero que tenga nota

Queremos ordenar de mejor a peor nota. Sirve para alumnos, para exámenes… Para cualquier cosa **que tenga nota**.

Con `extends` se le pone una condición al hueco:

```{literalinclude} ../programas/10-genericos-4.ts
:language: typescript
```

:::{tip} Predice
La tercera lista es de libros. ¿Qué pasará?
:::

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/10-genericos-4.json","titulo":"No entra cualquiera","etiqueta":"4 · extends","idea":"`T extends { nota: number }` se lee «T, que como mínimo tenga nota».",
"notas":{"0":"Dentro de la función se usa `a.nota`. Solo vale si seguro que la hay.",
"1":"Los alumnos tienen nota, y también nombre. Mira lo que sale: **conserva el nombre**.",
"2":"Los exámenes tienen nota y tema. Sale con su tema.",
"3":"Un libro no tiene nota. No hay por dónde ordenarlo."}}
```

¿Y no bastaba con pedir `{ nota: number }[]`, sin hueco? Para entrar, sí. Pero al salir solo sabrías que tienen nota: los nombres se habrían perdido, como en el apartado 1.

### 5 · Tipos con hueco

Los tipos también pueden tener huecos. ¿Recuerdas las uniones con etiqueta? Esta sirve para cualquier cosa que pueda salir mal:

```{literalinclude} ../programas/10-genericos-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/10-genericos-5.json","titulo":"Bien o mal","etiqueta":"5 · Respuesta<T>","idea":"En `Respuesta<number>`, el hueco se rellena con `number`.","variables":["r"],
"notas":{"12":"Dos posibilidades: ha ido bien y hay un número, o ha ido mal y hay un motivo.","13":"Ha ido bien. `valor` es un `number`: ahí ha ido a parar la `T`.","15":"Ha ido mal. Hay `motivo`, y no hay `valor`."},
"corre":{"1":"El `type` no hace nada al ejecutar.","3":"Se aprende la función.","11":"Se lee `\"7,5\"`.","4":"Se cambia la coma por un punto y se convierte.","5":"¿Ha salido un número?","8":"Sí. Va dentro de la respuesta.","12":"¿Ha ido bien?","13":"Se le suma 1, sin miedo."}}
```

Con `Respuesta<Alumno>` o `Respuesta<string[]>` serviría igual. Se escribe una vez.

De hecho, llevas usando un tipo con hueco desde el capítulo 3: `string[]` es otra manera de escribir `Array<string>`.

::::{div}
:class: afondo
### 6 · Cuándo sobra

Un hueco sirve para **relacionar** dos sitios: lo que entra y lo que sale, o dos cosas que entran. Si `T` aparece una sola vez, no relaciona nada:

```typescript
function escribe<T>(x: T): void {
  console.log(x);
}
```

Esto es lo mismo, y se lee mejor:

```typescript
function escribe(x: unknown): void {
  console.log(x);
}
```

Cuenta las veces que sale la letra. Si es una, sobra.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Un hueco | `function primero<T>(lista: T[])` | `def primero[T](lista: list[T])` | `fn primero<T>(lista: &[T])` |
| Con condición | `<T extends { nota: number }>` | `[T: ConNota]` | `<T: ConNota>` |
| La condición es | Una forma: que tenga ese campo | Una clase o un protocolo | Un *trait*, y hay que declararlo |
| Al ejecutar | El hueco no existe | El hueco no hace nada | Se fabrica una función para cada tipo |
:::

## Conexiones

- En matemáticas haces lo mismo con las letras. «Para todo número *x*…» es un hueco con nombre: lo que digas vale para cualquiera que pongas.
- `T extends { nota: number }` es la condición: «para todo *x* **positivo**…».

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"go","ruta":"/capitulos/genericos","texto":"Los mismos huecos, entre corchetes."},
{"libro":"cpp","ruta":"/capitulos/plantillas","texto":"Las plantillas: el compilador escribe una función por cada tipo."},
{"libro":"haskell","ruta":"/capitulos/tipos","texto":"Donde los huecos son lo normal, y se escriben en minúscula."}
]}
```

## La grieta

`Alumno` tiene nombre, correo y nota. Para la página pública hace falta lo mismo, pero **sin** el correo. Y para corregir una ficha, lo mismo, pero con todo opcional.

Podemos escribir tres tipos casi iguales. El día que `Alumno` gane un campo, habrá que acordarse de los otros dos.

## Ejercicios

1. **El último.** Escribe `ultimo`, para cualquier lista. ¿Qué devuelve con la lista vacía, y qué pone el cartel?

2. **¿Qué hay en T?** Di qué es `T` en cada llamada a `function veces<T>(x: T, n: number): T[]`: `veces("ja", 3)`, `veces(0, 5)`, `veces([1], 2)`.

3. **¿Sobra?** Di en cuáles sobra el hueco:
   - `function largo<T>(lista: T[]): number`
   - `function gira<T>(lista: T[]): T[]`
   - `function iguales<T>(a: T, b: T): boolean`

4. **Con condición.** Escribe `busca(lista, id)`, que encuentra el elemento con ese `id`. Tiene que valer para cualquier cosa que tenga `id: number`, y no perder los demás campos.

::::{div}
:class: afondo
5. **Un tipo con hueco.** Escribe `Pagina<T>`: una lista de `T`, el número de página y cuántas hay en total. Úsalo para una página de textos.
::::

## Solucionario

1. Con la lista vacía devuelve `undefined`, y el cartel lo avisa:

   ```typescript
   function ultimo<T>(lista: T[]): T | undefined {
     return lista[lista.length - 1];
   }
   ```

2. `string`, `number` y `number[]`. En la última, `T` es la lista entera, y sale una lista de listas.
3. Sobra en `largo`: basta `lista: unknown[]`. En `gira` hace falta, porque relaciona lo que entra con lo que sale. En `iguales` relaciona las dos entradas: así `iguales(1, "1")` no compila.
4. La condición, y el tipo que vuelve:

   ```typescript
   function busca<T extends { id: number }>(lista: T[], id: number): T | undefined {
     return lista.find((x) => x.id === id);
   }
   ```

::::{div}
:class: afondo
5. Igual que `Respuesta`:

   ```typescript
   type Pagina<T> = { cosas: T[]; pagina: number; total: number };

   const p: Pagina<string> = { cosas: ["Ana", "Leo"], pagina: 1, total: 4 };
   ```
::::
