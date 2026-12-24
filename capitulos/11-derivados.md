---
title: "Tipos a partir de otros"
subtitle: ¿Por qué copiar, si ya está escrito?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Tienes la lista de la clase en una hoja. Copias a mano los nombres en otra, para el tablón. Y otra vez, para la excursión.

Llega un alumno nuevo. Lo apuntas en la primera hoja. En el tablón no está.

## La pregunta

Con los tipos pasa lo mismo: una copia a mano se queda vieja, y nadie avisa.

¿Se puede decir «como aquel, pero sin el correo»?

## La idea

| Quieres decir | Se escribe |
|---|---|
| Como `Alumno`, pero todo puede faltar | `Partial<Alumno>` |
| Como `Alumno`, pero sin el correo | `Omit<Alumno, "correo">` |
| De `Alumno`, solo el nombre y la nota | `Pick<Alumno, "nombre" \| "nota">` |
| Los nombres de sus campos | `keyof Alumno` |
| Lo que hay en su campo `nota` | `Alumno["nota"]` |
| El tipo de algo que ya existe | `typeof TALLAS` |

Son tipos que se **calculan** a partir de otro. Si cambia el original, cambian solos.

## Construcción

### 1 · Lo mismo, pero todo puede faltar

Para corregir una ficha no hace falta mandarla entera. Solo lo que cambia:

```{literalinclude} ../programas/11-derivados-1.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derivados-1.json","titulo":"Campo a campo","etiqueta":"1 · Partial","idea":"`Partial` coge cada campo y le pone una interrogación.",
"notas":{"0":"Entran los tres campos de `Alumno`.","1":"El mismo nombre y el mismo tipo. Con `?`.","2":"Lo mismo.","3":"Y lo mismo.","fin":"Un tipo nuevo, con los tres campos opcionales. No lo hemos escrito: se ha calculado."}}
```

Donde pone `| undefined` ya sabes por qué es: lo que puede faltar lleva esa ficha.

Al ejecutarlo escribe la ficha de Ana con un 9. `{ ...alumno, ...cambio }` copia la ficha y pone encima lo que haya en `cambio`.

Y no se puede colar cualquier cosa: `corrige(ana, { notas: 9 })`, con una *s* de más, no compila.

### 2 · Lo mismo, pero sin una cosa

La página web de la clase es pública. El correo no puede salir.

:::{tip} Predice
¿Qué le pasará a cada campo?
:::

```{literalinclude} ../programas/11-derivados-2.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derivados-2.json","titulo":"Uno se queda fuera","etiqueta":"2 · Omit","idea":"`Omit` se lee «omite».",
"notas":{"0":"Los mismos tres campos.","1":"El nombre pasa.","2":"El correo, no.","3":"La nota, sí.","fin":"`Publico` no tiene `correo`. Si alguien lo escribe por despiste, no compila."}}
```

`Pick` es al revés: dices los que quieres. ¿Cuál usar? Piensa en el día que `Alumno` gane un campo, `telefono`:

- Con `Omit`, el teléfono **se cuela** en la página pública.
- Con `Pick`, se queda fuera hasta que lo pidas.

Para lo que se enseña a todo el mundo, `Pick` es más prudente.

:::{warning} El tipo no borra nada
`Publico` dice lo que tu código **puede usar**. Si a `enLaWeb` le asignas una variable que lleva dentro el correo, el correo sigue ahí al ejecutar. Para quitarlo de verdad hay que hacer un objeto nuevo, sin él. Lo veremos en la parte IV.
:::

### 3 · Los nombres de los campos

Queremos ordenar una clase por el campo que elija quien usa la página: por nombre, por nota… Solo valen los campos que existen.

```{literalinclude} ../programas/11-derivados-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/11-derivados-3.json","titulo":"Una errata menos","etiqueta":"3 · keyof","idea":"`campo` no es un texto cualquiera.","variables":["campo"],"alFinal":true,
"notas":{"5":"Tres fichas, sacadas de los campos de `Alumno`. Nadie las ha escrito a mano."},
"traduce":"`\"notas\"` no es ningún campo de `Alumno`. El campo se llama `\"nota\"`."}
```

`keyof` da los nombres. Con corchetes se pregunta qué hay en cada uno:

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derivados-3.json","titulo":"Preguntarle a un tipo","etiqueta":"3 · Por partes","idea":"Los corchetes hacen lo mismo que en un objeto, pero con tipos.",
"notas":{"0":"Tenemos `Alumno`. Le hacemos tres preguntas.","1":"¿Cómo se llaman tus campos? Una unión de tres textos.","2":"¿Qué hay en `nota`? Un número.","3":"¿Y en cualquiera de ellos? Un texto o un número."}}
```

### 4 · De la lista al tipo

En el capítulo 5 escribimos `type Talla = "S" | "M" | "L"`. Pero también hará falta la lista de verdad, para pintar los botones de la tienda.

Eso son dos copias. Con esto basta una:

```{literalinclude} ../programas/11-derivados-4.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derivados-4.json","titulo":"Primero la lista","etiqueta":"4 · typeof","idea":"De dentro hacia fuera: la lista, un sitio y cualquier sitio.",
"notas":{"0":"`TALLAS` existe al ejecutar: es una lista corriente. El tipo sale de ella.",
"1":"El tipo de la lista. Gracias a `as const`, recuerda qué hay en cada sitio y que no se puede cambiar.",
"2":"En el sitio 0 está la `\"S\"`.",
"3":"En el sitio «cualquier número» puede estar cualquiera de las tres. **Esa es la unión.**"}}
```

Si mañana hay XL, se añade a la lista y el tipo se entera solo.

Hay dos `typeof`, y se confunden. En un `if`, pregunta al ejecutar: `typeof x === "string"`. Detrás de un `type … =`, le pide un tipo al compilador.

::::{div}
:class: afondo
### 5 · Lo que haya en ese campo

Juntamos los huecos del capítulo anterior con `keyof`. Una función que da el campo que le pidas, de cualquier ficha:

```{literalinclude} ../programas/11-derivados-5.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derivados-5.json","titulo":"Cada campo, su tipo","etiqueta":"5 · A fondo","idea":"`K extends keyof T`: K tiene que ser un campo de T. Y devuelve `T[K]`, lo que haya en él.",
"notas":{"0":"Dos huecos. El segundo depende del primero.",
"1":"`K` es `\"nombre\"`, y en el nombre hay un texto.",
"2":"La misma función. Ahora devuelve un número.",
"3":"Y ahora, sí o no.",
"4":"La ficha no tiene `edad`. El mensaje enseña los campos que sí hay."}}
```

La misma función devuelve tipos distintos según lo que le pidas, y siempre acierta.
::::

:::{admonition} Las que ya vienen hechas
:class: seealso
| | Hace esto |
|---|---|
| `Partial<T>` | Todo puede faltar |
| `Required<T>` | Nada puede faltar |
| `Readonly<T>` | No se puede cambiar ningún campo |
| `Pick<T, K>` | Solo esos campos |
| `Omit<T, K>` | Todos menos esos |
| `Record<K, V>` | Un objeto con esos nombres, y `V` en cada uno |
| `ReturnType<typeof f>` | Lo que devuelve la función `f` |
| `NonNullable<T>` | `T`, sin `null` ni `undefined` |
:::

## Conexiones

- En una hoja de cálculo no escribes el total a mano: pones una fórmula. Si cambia un dato, el total se entera. Esto es una fórmula, con tipos.
- En una base de datos, una **vista** es lo mismo: una tabla que se saca de otra, sin copiarla.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"sql","ruta":"/capitulos/vistas","texto":"Una tabla calculada a partir de otra."},
{"libro":"python","ruta":"/capitulos/diccionarios","texto":"Claves y valores, al ejecutar."}
]}
```

## La grieta

`Partial`, `Omit`, `Pick`… Funcionan, y ya vienen hechas.

Pero no son magia del compilador. Están escritas en TypeScript, en una línea cada una. Con dos piezas que aún no conocemos: una que **pregunta** y otra que **recorre**.

## Ejercicios

1. **Con las hechas.** A partir de `type Libro = { titulo: string; autor: string; paginas: number; leido: boolean }`, escribe:
   - Un libro sin `leido`.
   - Solo el título y el autor.
   - Un cambio, donde todo puede faltar.

2. **¿Qué es?** Con el mismo `Libro`: `Libro["paginas"]`, `keyof Libro`, `Libro["titulo" | "leido"]`.

3. **El horario.** Escribe, con `Record`, un objeto que tenga de lunes a viernes, y en cada día una lista de asignaturas. ¿Qué pasa si te olvidas del jueves?

4. **Una sola lista.** A partir de `const PALOS = ["oros", "copas", "espadas", "bastos"] as const`, saca el tipo `Palo`. ¿Qué pasa si quitas el `as const`?

::::{div}
:class: afondo
5. **Cambiar un campo.** Escribe `con(ficha, campo, valor)`, que devuelve una copia con ese campo cambiado. Que `con(ana, "nota", "diez")` no compile.
::::

## Solucionario

1. `Omit<Libro, "leido">`, `Pick<Libro, "titulo" | "autor">` y `Partial<Libro>`.
2. `number`; `"titulo" | "autor" | "paginas" | "leido"`; y `string | boolean`.
3. Si falta un día, no compila, y el mensaje dice cuál:

   ```typescript
   type Dia = "lunes" | "martes" | "miércoles" | "jueves" | "viernes";
   type Horario = Record<Dia, string[]>;
   ```

4. `type Palo = (typeof PALOS)[number];`. Sin `as const`, la lista es un `string[]` corriente, y `Palo` se queda en `string`: vale cualquier texto.

::::{div}
:class: afondo
5. El valor tiene que ser del tipo de **ese** campo, `T[K]`:

   ```typescript
   function con<T, K extends keyof T>(ficha: T, campo: K, valor: T[K]): T {
     return { ...ficha, [campo]: valor };
   }
   ```
::::
