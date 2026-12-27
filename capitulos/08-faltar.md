---
title: "Lo que puede faltar"
subtitle: ¿Y si no está?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En una ficha de inscripción pone: «Teléfono del tutor (si tienes)».

Muchas fichas llegan con ese hueco en blanco. No están mal rellenadas. Pero quien vaya a llamar tiene que mirar antes si hay número.

## La pregunta

¿Cómo se dice «esto puede faltar»? ¿Y qué se hace, sin llenar el programa de preguntas?

## La idea

| En la ficha | En TypeScript |
|---|---|
| «Si tienes» | `tutor?: string` |
| El hueco en blanco | `undefined` |
| Mirar si lo ha puesto | `alumno.tutor === undefined` |
| «Si no hay, pon *familia*» | `alumno.tutor ?? "familia"` |
| «Si hay ficha, mira el tutor» | `ficha?.tutor` |

## Construcción

### 1 · Una interrogación

:::{tip} Predice
`tutor` lleva `?`. Queremos escribirlo en mayúsculas. ¿Nos dejará?
:::

```{literalinclude} ../programas/08-faltar-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-faltar-1.json","titulo":"Un hueco es una ficha","etiqueta":"1 · tutor?","idea":"Seguimos el campo `alumno.tutor`.","variables":["alumno.tutor"],
"notas":{"4":"Hemos escrito `tutor?: string`. Y el compilador ve dos fichas: un texto, o `undefined`."},
"traduce":"`alumno.tutor` puede ser `undefined`. Y a `undefined` no se le puede pedir nada."}
```

La interrogación no es un tipo nuevo. Es una unión, como las que ya conoces, con la ficha `undefined` puesta sola.

### 2 · Mirar antes

```{literalinclude} ../programas/08-faltar-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-faltar-2.json","titulo":"Primero, el hueco","etiqueta":"2 · Preguntar","idea":"Ana tiene tutor. Leo ha dejado el hueco en blanco.","variables":["alumno.tutor"],
"notas":{
"4":"¿Falta?","5":"Falta. Se le escribe a la familia.",
"7":"Si faltara, habría acabado en la línea 5. Aquí hay un texto."},
"corre":{"1":"El `type` no hace nada al ejecutar.","3":"Se aprende la función.",
"10":"Con Ana.","11":"Con Leo, que no tiene `tutor`.",
"4":["Hay tutor: `\"Marta\"`.","No hay: `undefined`. Nadie lo ha escrito, y al pedirlo sale esto."],
"7":"Se usa.","5":"Se escribe a la familia."}}
```

### 3 · Un valor de repuesto

Muchas veces la respuesta es corta: «y si no hay, pon esto otro». Para eso está `??`.

Antes se escribía con `||`, y todavía lo verás por todas partes. Se parecen. No son iguales.

En una tienda, si no han dicho cuántas unidades, se supone que 10:

:::{tip} Predice
Hay dos llamadas: con `undefined` y con `0`. ¿Qué escribe cada una?
:::

```{literalinclude} ../programas/08-faltar-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-faltar-3.json","titulo":"El cero otra vez","etiqueta":"3 · || y ??","idea":"La misma cuenta, de las dos maneras.","empieza":"corre",
"notas":{
"2":"Un número, o nada.","3":"`conO` es un número seguro: si faltaba, 10.","4":"Y `conDos`, también. Para el compilador, las dos valen."},
"corre":{"1":"Se aprende la función.","7":"No han dicho cuántas.","8":"Han dicho que **cero**.",
"2":["Falta el dato.","Hay un dato, y es 0."],
"3":["`||` ha puesto el 10.","`||` ha puesto un 10. Pero sí había dato: era 0."],
"4":["`??` también ha puesto el 10. Aquí coinciden.","`??` ha respetado el 0."],
"0":"Con el cero, `||` se ha inventado diez unidades."}}
```

- `||` cambia todo lo que cuenta como «no»: `undefined`, `null`, `0`, `""`, `false`.
- `??` cambia solo lo que **falta**: `undefined` y `null`.

Si lo que quieres decir es «si falta», escribe `??`.

### 4 · Preguntar por el camino

`find` busca en una lista. Si no encuentra nada, devuelve `undefined`, y su tipo lo dice.

Entonces hay dos huecos seguidos: puede que no esté el alumno y, si está, puede que no tenga tutor. Con `?.` se pregunta mientras se avanza: **si no hay nada, se para ahí** y da `undefined`.

```{literalinclude} ../programas/08-faltar-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-faltar-4.json","titulo":"Paso a paso, sin caerse","etiqueta":"4 · ?.","idea":"Eva no está en la clase.","variables":["ana","eva","una","otra"],
"notas":{
"5":"Se ha buscado a Ana. Puede estar o no.","6":"Con Eva, igual.",
"7":"`una` ha salido de `ana?.tutor`. Puede faltar Ana, o su tutor: hay dos fichas.",
"8":"`otra` lleva `??` con un repuesto. Ya no puede faltar: es un texto."},
"corre":{
"1":"El `type` no hace nada.","3":"Una clase con dos alumnos.",
"4":"Se busca a Ana.","5":"Ana está. Ahora, a Eva.",
"6":"Eva no está: `undefined`.",
"7":"De Ana se ha podido llegar hasta su tutora.",
"8":"Con Eva, `?.` se ha parado y ha dado `undefined`. Y `??` ha puesto el repuesto.",
"0":"Dos huecos, y el programa no se ha caído."}}
```

Compara con el capítulo 3. Allí, `notas[9]` decía ser un número aunque no hubiera nada. `find` es más sincero: su cartel avisa.

### 5 · ¿undefined o null?

JavaScript tiene dos maneras de decir «nada»:

| | Quiere decir | Quién lo pone |
|---|---|---|
| `undefined` | «Aquí no se ha puesto nada» | Casi siempre, el lenguaje |
| `null` | «Aquí no hay nada, y lo digo yo» | Una persona, o una base de datos |

`??` y `?.` tratan igual a los dos. En tu código, elige uno y no mezcles. Aquí usamos `undefined`, que es el que sale solo.

::::{div}
:class: afondo
### 6 · El signo de «fíate de mí»

Una exclamación detrás, `leo.tutor!`, quiere decir «esto no falta, seguro». El compilador tumba la ficha `undefined` y no pregunta más.

```{literalinclude} ../programas/08-faltar-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-faltar-5.json","titulo":"Promesa rota","etiqueta":"6 · A fondo","idea":"Compara `tutor` en los dos modos.","variables":["leo.tutor","tutor"],
"notas":{"4":"Puede faltar.","5":"Con el `!`, `tutor` es un texto. Lo has dicho tú.","0":"El compilador no tiene ninguna queja."},
"corre":{"1":"El `type` no hace nada.","3":"Leo, sin tutor.","4":"El `!` no comprueba nada. Al ejecutar, ni existe.","5":"El compilador creía que aquí había un texto. Hay `undefined`."}}
```

Es primo del `as` del capítulo 6: no arregla nada, solo hace callar. Si lo escribes, que sea porque sabes algo que el compilador no puede saber. Y casi siempre hay una salida mejor: un `if` o un `??`.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| «Puede faltar» | `string \| undefined` | `str \| None` | `Option<String>` |
| Con repuesto | `x ?? "nadie"` | `x if x is not None else "nadie"` | `x.unwrap_or("nadie".to_string())` |
| Avanzar si hay | `ana?.tutor` | `ana.tutor if ana else None` | `ana.and_then(\|a\| a.tutor)` |
| «Fíate de mí» | `x!`: no comprueba, y falla más tarde | `cast(str, x)`: tampoco comprueba | `x.unwrap()`: comprueba, y se para ahí mismo |
:::

## Conexiones

- `||` y `??` son el mismo despiste de la tienda del capítulo 6, la que decía «No lo sabemos» con cero unidades. **Cero no es lo mismo que nada.** Un 0 en un examen no es lo mismo que no presentarse.
- En una base de datos, el hueco se llama `NULL`, y tiene sus propias reglas.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/capitulos/option","texto":"Option: la caja que puede venir vacía."},
{"libro":"haskell","ruta":"/capitulos/maybe-either","texto":"Maybe, y cómo encadenar pasos que pueden fallar."},
{"libro":"sql","ruta":"/capitulos/where","texto":"NULL, en las tablas: ni cero, ni texto vacío."}
]}
```

## La grieta

Un hueco es fácil: o está o no está.

Ahora imagina que llega una caja por correo. Está, eso seguro. Pero no pone nada, ni sabes quién la manda. Puede ser un número, un texto, una lista o cualquier cosa.

¿Qué tipo tiene lo que no sabes qué es?

## Ejercicios

1. **El saludo.** Escribe `saluda(nombre?: string)`. Si no dan nombre, que salude a «quien seas».

2. **¿Cuál escribirías?** Di si pondrías `||` o `??`, y por qué:
   - El volumen guardado, o 50 si no hay.
   - El apodo escrito en un formulario, o «Anónimo» si lo ha dejado vacío.

3. **¿Qué da?** Sin ejecutarlo: `null ?? 5`, `0 ?? 5`, `"" || "nada"`, `false ?? true`.

4. **La cadena.** Con `type Clase = { delegado?: { nombre: string; correo?: string } }`, escribe en una línea el correo del delegado de `c`, o `"sin correo"`.

::::{div}
:class: afondo
5. **Sin exclamación.** Arregla el programa del apartado 6 para que escriba `SIN TUTOR` cuando no haya.
::::

## Solucionario

1. Con un repuesto:

   ```typescript
   function saluda(nombre?: string): string {
     return "Hola, " + (nombre ?? "quien seas");
   }
   ```

   También vale el valor por defecto del capítulo 4: `nombre = "quien seas"`.
2. El volumen, con `??`: un 0 es «en silencio», y hay que respetarlo. El apodo, con `||`: si está vacío, llega `""`, y ahí **sí** queremos el repuesto. `??` dejaría el texto vacío.
3. `5`, `0`, `"nada"` y `false`. `??` solo se fija en si falta: `0` y `false` están. Si las pegas en el editor, TypeScript las subraya: el valor de la izquierda está escrito ahí mismo, y ya sabe qué va a salir. Con una variable no protestaría.
4. `c.delegado?.correo ?? "sin correo"`.

::::{div}
:class: afondo
5. Cambiando el `!` por un `??`: `const tutor = leo.tutor ?? "sin tutor";`.
::::
