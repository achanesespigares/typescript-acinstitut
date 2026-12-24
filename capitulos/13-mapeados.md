---
title: "Transformar un tipo entero"
subtitle: ¿Y si lo hago campo a campo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} A fondo
Este capítulo se puede dejar para la segunda lectura. Con los tipos hechos del capítulo 11 se llega muy lejos.
:::

## Punto de partida

Una impresora de etiquetas. Le das la lista de la clase y una plantilla: «Pupitre de ____».

No escribes treinta etiquetas. Escribes **una**, y la máquina la repite con cada nombre.

## La pregunta

Tenemos un tipo con tres campos y queremos otro con los tres campos cambiados de la misma manera.

¿Cómo se escribe «para cada campo, esto»?

## La idea

| En la impresora | En TypeScript |
|---|---|
| Para cada nombre de la lista | `[K in keyof T]` |
| El hueco de la plantilla | `K` |
| Lo que se imprime | Lo que va detrás de `:` |
| Lo que ya sabías de ese alumno | `T[K]` |

Es un bucle. Se parece a `for (const k of campos)`, pero recorre un tipo. Se le llama **tipo mapeado**.

## Construcción

### 1 · Partial, por dentro

```{literalinclude} ../programas/13-mapeados-1.ts
:language: typescript
```

Despacio: **para cada `K`** de los campos de `T`, un campo que se llama `K`, que **puede faltar** (`?`), y que lleva **lo mismo que llevaba** (`T[K]`).

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/13-mapeados-1.json","titulo":"Una plantilla, tres campos","etiqueta":"1 · Para cada campo","idea":"`K` va valiendo `\"nombre\"`, `\"correo\"` y `\"nota\"`.",
"notas":{"0":"`T` es `Alumno`, con tres campos.",
"1":"`K` es `\"nombre\"`, y `T[K]` es `string`.",
"2":"`K` es `\"correo\"`.",
"3":"`K` es `\"nota\"`, y `T[K]` es `number`.",
"fin":"Es `Partial`. La que trae TypeScript está escrita así, con otras letras."}}
```

### 2 · Cambiar lo que hay

En un formulario de una web, todo lo que se escribe es texto. También la nota.

:::{tip} Predice
Solo hemos cambiado `T[K]` por `string`. ¿Qué campo notará la diferencia?
:::

```{literalinclude} ../programas/13-mapeados-2.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/13-mapeados-2.json","titulo":"Todo es texto","etiqueta":"2 · Otro tipo","idea":"Los nombres se conservan. Lo de dentro, no.","trampas":["nota: number"],
"notas":{"0":"Los mismos tres campos.","1":"Ya era un texto.","2":"También.","3":"Aquí está el cambio: la nota **llega como texto**.","fin":"Y por eso, en `lee`, hace falta `Number(f.nota)`. Si se te olvida, no compila."}}
```

¿Te acuerdas de las dos entradas que costaban «212» en el capítulo 2? Este tipo es la vacuna.

### 3 · Cambiar el nombre

Con `as` se le puede dar otro nombre a cada campo. Y se puede fabricar juntando trozos de texto, igual que con las comillas invertidas de JavaScript.

Una app quiere enterarse de cada cambio en la ficha: `cambiaNombre`, `cambiaCorreo`, `cambiaNota`.

```{literalinclude} ../programas/13-mapeados-3.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/13-mapeados-3.json","titulo":"Nombres fabricados","etiqueta":"3 · as","idea":"`Capitalize` pone la primera letra en mayúscula.",
"notas":{"0":"De cada campo sale una función.",
"1":"De `nombre` sale `cambiaNombre`. Recibe un texto, porque el nombre lo es.",
"2":"De `correo`, `cambiaCorreo`.",
"3":"De `nota`, `cambiaNota`. Y esta recibe un **número**.",
"fin":"Añade un campo a `Alumno`, y el compilador te pedirá su aviso."}}
```

`string & K` está ahí porque el nombre de un campo podría no ser un texto. Quiere decir: «`K`, siempre que sea texto».

En la línea 9 del programa, `valor.toFixed(1)` compila sin que nadie haya dicho que `valor` es un número. Lo sabe por la plantilla.

### 4 · Quitar campos

Si al nombre le toca `never`, el campo no sale. Ya sabemos preguntar, así que juntamos las dos piezas: **recorrer** y **preguntar**.

Una partida tiene datos y tiene funciones. Para guardarla, solo sirven los datos.

```{literalinclude} ../programas/13-mapeados-4.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/13-mapeados-4.json","titulo":"Solo los datos","etiqueta":"4 · Recorrer y preguntar","idea":"Para cada campo: ¿es una función? Entonces, fuera.",
"notas":{"0":"Dos datos y dos funciones.","1":"Un texto. Se queda.","2":"Un número. Se queda.","3":"Una función: a su nombre le toca `never`, y no sale.","4":"Otra. Tampoco.","fin":"Justo lo que se puede guardar."}}
```

### 5 · Quitar marcas

Igual que se pone `?`, se quita con un menos delante:

| Plantilla | Hace esto | Ya viene hecha |
|---|---|---|
| `[K in keyof T]?: T[K]` | Todo puede faltar | `Partial` |
| `[K in keyof T]-?: T[K]` | Nada puede faltar | `Required` |
| `readonly [K in keyof T]: T[K]` | Nada se puede cambiar | `Readonly` |
| `-readonly [K in keyof T]: T[K]` | Se puede volver a cambiar | No |

### 6 · ¿Merece la pena?

Con esto se pueden escribir tipos larguísimos que casi nadie entiende. Antes de hacerlo, tres preguntas:

- **¿Ya está hecho?** Mira la tabla del capítulo 11.
- **¿Cuántas veces lo usarás?** Para un solo sitio, tres campos escritos a mano se leen mejor.
- **¿Lo entenderá quien lo lea?** Un tipo que nadie entiende no protege: estorba.

Los tipos están para que el programa se entienda. Si lo complican, se han equivocado de bando.

:::{admonition} La misma idea en otros sitios
:class: seealso
| | Para cada campo… | Cuándo |
|---|---|---|
| TypeScript | `{ [K in keyof T]: … }` | Al compilar |
| Python | `{k: f(v) for k, v in ficha.items()}` | Al ejecutar, y con valores |
| Rust | Un `#[derive(…)]`, que escribe código por ti | Al compilar |
:::

## Conexiones

- Es el `map` de las listas, pero con los campos de un tipo. La misma plantilla para cada uno.
- `Partial`, `Pick` y compañía dejan de ser mágicas. En tu editor, pulsa sobre `Partial` con Ctrl o Cmd: te lleva a su línea.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"haskell","ruta":"/capitulos/map-filter","texto":"map y filter, con listas de verdad."},
{"libro":"rust","ruta":"/capitulos/traits","texto":"Pedirle al compilador que escriba código por ti."},
{"libro":"python","ruta":"/capitulos/diccionarios","texto":"Recorrer las claves de un diccionario, al ejecutar."}
]}
```

## La grieta

En esta parte, el compilador ha hecho cuentas de verdad: ha preguntado, recorrido y fabricado nombres.

Y todo eso ha pasado **antes** de ejecutar. Cuando el programa arranca, ¿qué queda de `Alumno`, de `Avisos` y de `T`?

Nada. Y conviene saber lo que eso significa.

## Ejercicios

1. **¿Qué sale?** Con `type Punto = { x: number; y: number }`: `{ [K in keyof Punto]: string }` y `{ [K in keyof Punto]?: Punto[K] }`.

2. **Marcas.** Escribe `SiNo<T>`: los mismos campos, y en cada uno un `boolean`. ¿Para qué serviría con un formulario?

3. **Completo.** Escribe `Completo<T>`, que quita todas las interrogaciones. Pruébalo con `{ nombre: string; tutor?: string }`.

4. **Escribe Pick.** Tiene dos huecos, `T` y `K`, y `K` tiene que ser alguno de los campos de `T`. No hay que recorrer `keyof T`. ¿Qué hay que recorrer?

5. **Solo los números.** Escribe `Numeros<T>`, que deja solo los campos que son `number`. Con `Alumno`, tiene que quedar `{ nota: number }`.

## Solucionario

1. `{ x: string; y: string }` y `{ x?: number; y?: number }`.
2. Sirve para saber qué casillas ha tocado ya quien lo rellena:

   ```typescript
   type SiNo<T> = { [K in keyof T]: boolean };
   ```

3. Con un menos delante de la interrogación. Da `{ nombre: string; tutor: string }`:

   ```typescript
   type Completo<T> = { [K in keyof T]-?: T[K] };
   ```

4. Se recorre `K`, que ya son los elegidos:

   ```typescript
   type Elige<T, K extends keyof T> = { [C in K]: T[C] };
   ```

5. Recorriendo y preguntando:

   ```typescript
   type Numeros<T> = { [K in keyof T as T[K] extends number ? K : never]: T[K] };
   ```
