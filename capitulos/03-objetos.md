---
title: "Objetos y listas"
subtitle: ¿Qué tiene que llevar la ficha?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

El primer día de clase, cada alumno rellena una ficha: nombre, curso, teléfono. Todas las fichas son iguales; lo que cambia es lo que se escribe.

Si falta el teléfono, la secretaría te la devuelve. No hace falta que nadie llame y descubra el hueco un mes después.

## La pregunta

Un programa está lleno de fichas: alumnos, productos, mensajes. ¿Cómo decimos qué tiene que llevar cada una? ¿Y quién hace de secretaría?

## La idea

| En la secretaría | En TypeScript |
|---|---|
| El modelo de ficha | `type Alumno = { … }` |
| Una ficha rellena | Un **objeto** |
| Un hueco | Un campo, con su tipo |
| La carpeta con todas | Una **lista**: `Alumno[]` |
| La secretaría | El compilador |

## Construcción

### 1 · El modelo

```{literalinclude} ../programas/03-objetos-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objetos-1.json","titulo":"Una ficha rellena","etiqueta":"1 · type","idea":"`Alumno` es un tipo que hemos inventado nosotros.","todo":true,
"notas":{
"1":"Aquí no se crea ningún alumno. Solo se dice **cómo son**.",
"3":"Se rellena una ficha, y se comprueba contra el modelo.",
"4":"`ana` es un `Alumno`: tiene `nombre` y `nota`, y nada más.",
"5":"Se puede cambiar lo que hay **dentro** aunque sea `const`. Lo que no se puede es cambiar `ana` por otra ficha.",
"0":"Todo en orden."},
"corre":{"1":"Los tipos no se ejecutan: se borran.","3":"Nace la ficha.","4":"Un 9.","5":"Ahora, un 10."}}
```

Con el punto se entra en la ficha: `ana.nota`. Si escribes `ana.` en el editor y esperas, te enseña los campos que hay. Para mucha gente, solo por eso ya vale la pena.

### 2 · La secretaría

```{literalinclude} ../programas/03-objetos-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objetos-2.json","titulo":"Falta la nota","etiqueta":"2 · Lo que falta","idea":"El modelo pide dos cosas.","todo":true,
"notas":{"1":"El modelo: `nombre` y `nota`.","3":"Una ficha nueva. ¿Cumple el modelo?"},
"traduce":"A `leo` le falta `nota`, y el tipo `Alumno` la pide."}
```

También avisa de lo que sobra y de lo que está mal escrito:

| Escribes | Te dice |
|---|---|
| `{ nombre: "Eva", nota: 7, clase: "2B" }` | Que `clase` no existe en `Alumno` |
| `{ nombre: "Pol", notta: 7 }` | Que `notta` no existe. ¿No será `nota`? |

¿Y si hay algo que **puede** faltar? Se pone una interrogación:

```typescript
type Alumno = { nombre: string; nota: number; tutor?: string };
```

Ahora se puede dejar en blanco. A cambio, antes de usar `ana.tutor` habrá que preguntar si está. Es el capítulo 8.

### 3 · Una lista, y una mentira pequeña

`number[]` se lee «lista de números». Con `push` se añade al final, y el primero es el **0**.

:::{tip} Predice
Hay cuatro notas. ¿De qué tipo dirá el compilador que es `notas[9]`? ¿Y qué habrá de verdad?
:::

```{literalinclude} ../programas/03-objetos-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objetos-3.json","titulo":"La décima de cuatro","etiqueta":"3 · Listas","idea":"Compara `decima` en los dos modos.","todo":true,
"notas":{
"1":"Tres números entre corchetes.",
"2":"Es una lista de números: `number[]`. Un `push(\"8\")`, con comillas, no compilaría.",
"3":"Sigue siendo `number[]`. El compilador no lleva la cuenta de cuántos hay.",
"4":"Lo que sale de una lista de números es un número.",
"5":"`decima` también: `number`. Y aquí el compilador **se equivoca**.",
"0":"No ha visto nada raro."},
"corre":{"2":"Tres notas.","3":"Ya son cuatro.","4":"El sitio 0 es el primero: 9.","5":"En el sitio 9 no hay nada: `undefined`.","0":"El tipo decía `number`, y no había nada."}}
```

Es una mentira pequeña y consciente. Si desconfiara, tendrías que preguntar cada vez que sacas algo de una lista, incluso cuando es evidente que está.

Así que aquí te toca a ti: antes de fiarte de un sitio, mira `notas.length`. O mejor, recorre la lista entera, que así nunca te sales.

### 4 · Una carpeta de fichas

Se juntan las dos ideas: una lista de alumnos.

```{literalinclude} ../programas/03-objetos-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objetos-4.json","titulo":"De una en una","etiqueta":"4 · Recorrer","idea":"`for (const alumno of clase)` saca las fichas de la carpeta, una cada vez.","todo":true,
"notas":{
"1":"El modelo de siempre.",
"3":"Cada ficha de la lista se comprueba.",
"7":"`clase` es `Alumno[]`: una lista de alumnos.",
"8":"Si la lista es de alumnos, cada `alumno` es un `Alumno`. Tampoco lo hemos dicho.",
"9":"Y por eso sabe que tiene `nombre`.",
"0":"`alumno` era del bucle, y ha desaparecido con él."},
"corre":{"1":"Los tipos se borran.","3":"Dos fichas.","7":"Empieza a recorrerlas.","8":["Ana tiene un 9. No entra.","Leo tiene un 4. Entra."],"9":"A repasar con Leo."}}
```

::::{div}
:class: afondo
### 5 · Dos nombres para la misma ficha

:::{tip} Predice
Cambiamos la nota de `otra`. ¿Cambiará la de `ana`? ¿Y la de `copia`?
:::

```{literalinclude} ../programas/03-objetos-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objetos-5.json","titulo":"La misma, o una igual","etiqueta":"5 · A fondo","idea":"Aquí interesa lo que pasa al ejecutar.","todo":true,"empieza":"corre",
"notas":{"1":"El modelo.","3":"Una ficha.","4":"`ana` es un `Alumno`.","5":"`otra` también. Si son la misma o dos iguales, el tipo **no lo dice**.","6":"`copia` tiene los mismos campos. El compilador enseña su forma, y sirve como `Alumno`.","7":"Para el compilador no ha pasado nada especial.","0":"Los tipos no cuentan quién comparte qué."},
"corre":{"1":"Los tipos se borran.","3":"Nace la ficha de Ana.","4":"`otra` no es una ficha nueva: es otro nombre para la misma.","5":"`{ ...ana }` crea una ficha nueva y copia los campos.","6":"Se cambia la nota de `otra`.","7":"Y ha cambiado la de `ana`, porque es la misma. `copia` conserva su 9."}}
```

Con objetos y listas, `=` no copia. Es el origen de muchos fallos raros, y aquí el compilador no puede ayudarte.

`{ ...ana }` copia **solo el primer nivel**. Si dentro hubiera otra lista, esa se seguiría compartiendo.

Y cuando a una ficha ya no le queda ningún nombre, JavaScript la tira él solo. No tienes que devolver la memoria: de eso se encarga el **recolector**.

### 6 · Parejas

A veces quieres un número fijo de cosas, cada una de un tipo. Se llama **tupla**:

```typescript
const pareja: [string, number] = ["Ana", 9];
```

`pareja[0]` es un `string`, `pareja[1]` es un `number`, y no hay más. Si puedes elegir, un objeto se entiende mejor: `pareja.nota` dice más que `pareja[1]`.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| El modelo | `type Alumno = { … }` | `@dataclass` | `struct Alumno { … }` |
| Una lista de fichas | `Alumno[]` | `list[Alumno]` | `Vec<Alumno>` |
| Pedir un sitio que no existe | `undefined`, sin avisar | Error al ejecutar | Se para al ejecutar |
| `otra = ana` | El mismo objeto | El mismo objeto | Se lo das: `ana` ya no vale |
:::

## Conexiones

- Para TypeScript, dos tipos con los mismos campos son el mismo, se llamen como se llamen. Mira **la forma**, no el nombre.
- Una tabla de una base de datos es esto mismo: columnas con su tipo y una fila por ficha.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"sql","ruta":"/capitulos/restricciones","texto":"La secretaría de una base de datos: lo que falta no entra."},
{"libro":"rust","ruta":"/capitulos/struct","texto":"La misma ficha, con un solo dueño."},
{"libro":"mojo","ruta":"/capitulos/listas","texto":"Cómo crece una lista por dentro."}
]}
```

## La grieta

Ya tenemos datos bien guardados. Pero para saber quién ha suspendido hemos escrito un bucle, y para la media escribiríamos otro, y para los sobresalientes, otro.

Si algo se va a hacer muchas veces, merece un nombre.

## Ejercicios

1. **La ficha de un libro.** Escribe el tipo `Libro`, con título, número de páginas y si lo has leído o no.

2. **Páginas leídas.** Con una lista `libros: Libro[]`, suma las páginas de los que has leído.

3. **¿Qué falla?** Busca las líneas que tienen un error:

   ```typescript
   const notas = [9, 4];
   notas.push("8");
   const eva: Alumno = { nombre: "Eva", nota: "7" };
   ```

4. **La décima, con cuidado.** Cambia el programa del apartado 3 para que, si no hay décima nota, escriba «No hay décima».

::::{div}
:class: afondo
5. **Más estricto.** El compilador tiene una opción, `--noUncheckedIndexedAccess`, para que deje de fiarse con las listas. ¿Qué tipo tendrá entonces `notas[9]`? ¿Qué ganas y qué pierdes?

6. **Uno o dos.** ¿Qué escribe?

   ```typescript
   const p = { x: 1, y: 2 };
   const q = p;
   q.x = 7;
   const r = { ...p, y: 0 };
   console.log(p.x, r);
   ```
::::

## Solucionario

1. `type Libro = { titulo: string; paginas: number; leido: boolean };`
2. Un acumulador y un bucle:

   ```typescript
   let paginas = 0;
   for (const libro of libros) {
     if (libro.leido) {
       paginas += libro.paginas;
     }
   }
   ```

3. `"8"` y `"7"` llevan comillas: son textos, y en los dos sitios van números. La primera línea está bien.
4. Preguntando antes de usarla. Y como el compilador cree que siempre hay un número, eres tú quien tiene que acordarse:

   ```typescript
   if (decima === undefined) {
     console.log("No hay décima");
   }
   ```

::::{div}
:class: afondo
5. `number | undefined`: un número o nada. Ganas que te obligue a preguntar. Pierdes comodidad, porque también te obliga cuando tú ya sabes que está.
6. `7 { x: 7, y: 0 }`. `q` y `p` son el mismo objeto. `r` es nuevo: copia los campos de `p` y después cambia la `y`.
::::
