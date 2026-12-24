---
title: "Variables y tipos"
subtitle: ¿Cómo lo sabe, si no se lo has dicho?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En la cocina hay un bote de cristal sin etiqueta. Dentro hay arroz.

No hace falta que nadie escriba «arroz»: se ve. Y desde ese día, si alguien va a echar lentejas en el bote del arroz, le dices que no.

## La pregunta

El compilador hace lo mismo con las variables. Mira lo primero que guardas y ya sabe de qué es el bote.

¿Qué ve, exactamente? ¿Y qué pasa si le tapas los ojos?

## La idea

| En la cocina | En TypeScript |
|---|---|
| Un bote que rellenas | `let` |
| Un frasco cerrado al vacío | `const` |
| Se ve lo que hay | El tipo se **deduce** |
| Una etiqueta | `let edad: number` |
| Un bote pintado de negro | `any` |

## Construcción

### 1 · Lo que se ve, no se dice

:::{tip} Predice
No hay ni un tipo escrito. ¿Qué dirá el compilador que es `nombre`? Pista: no es exactamente «un texto».
:::

```{literalinclude} ../programas/02-variables-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/02-variables-1.json","titulo":"Sin decir nada","etiqueta":"1 · Deducir","idea":"Detrás de los dos puntos, el tipo que ha deducido el compilador.","todo":true,
"notas":{
"1":"Todavía no hay nada.",
"2":"`edad` nació con un 17: es un `number`. Con `let`, mañana puede ser otro número.",
"3":"`nombre` es… `\"Ana\"`. No «un texto»: **ese** texto. Es una constante y no va a cambiar, así que el compilador lo sabe con toda precisión.",
"4":"Un número más uno es un número.",
"5":"Una comparación solo puede dar sí o no: `boolean`.",
"0":"Tres tipos, y no hemos escrito ninguno."},
"corre":{"2":"17, de momento.","3":"Un texto.","4":"Ha cumplido 18.","5":"18 es mayor o igual que 18: `true`."}}
```

Los tres tipos de todos los días:

| Tipo | Para qué | Ejemplos |
|---|---|---|
| `number` | Contar y medir | `17`, `1.7`, `-3` |
| `string` | Textos | `"Ana"`, `'Vic'` |
| `boolean` | Sí o no | `true`, `false` |

¿`let` o `const`? Empieza siempre por `const`. Cámbialo a `let` solo si de verdad va a cambiar. Cuanto menos se mueve, más sabe el compilador, y más sabe quien lo lee.

### 2 · El bote del arroz

```{literalinclude} ../programas/02-variables-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/02-variables-2.json","titulo":"Lentejas, no","etiqueta":"2 · No cambia","idea":"`edad` nació número.","todo":true,
"notas":{"1":"Nace `edad`.","2":"Es un `number`, y lo será siempre."},
"traduce":"Ahí van números, y esto es un texto. El **valor** puede cambiar; el **tipo**, no."}
```

En JavaScript esto se puede hacer, y el susto viene después, cuando alguien suma uno a la edad.

Si quieres poner tú la etiqueta, va con dos puntos: `let edad: number = 17`. Aquí sobra, porque se ve. Hace falta cuando no hay nada que ver, como en las funciones.

### 3 · Dos y doce

Dos entradas de 12 €. El precio ha llegado de un formulario, y los formularios **siempre** dan textos.

:::{tip} Predice
El programa compila. ¿Qué escribe?
:::

```{literalinclude} ../programas/02-variables-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/02-variables-3.json","titulo":"El tipo da la pista","etiqueta":"3 · Sumar no siempre es sumar","idea":"No hay ningún error. Pero mira el tipo de `total`.","todo":true,
"notas":{
"1":"Empieza a leer.",
"2":"`entradas` es el 2.",
"3":"`precio` es `\"12\"`, con comillas: un texto.",
"4":"`total` es un **`string`**. ¿Un total que es un texto? Ahí está el fallo, a la vista.",
"0":"Ni una queja. Pegar un texto detrás de otro está permitido."},
"corre":{"2":"Dos entradas.","3":"El precio, en texto.","4":"No ha sumado: ha **pegado** el 2 y el 12.","0":"Doscientos doce."}}
```

Con textos, `+` pega. Basta con que uno de los dos lo sea.

El compilador no avisa, porque muchas veces es lo que quieres: `"Hola, " + nombre`. Pero te lo **enseña**: pon el ratón encima de `total` y verás `string`.

Se arregla convirtiendo: `Number(precio)`. Eso sí, con cuidado:

| Escribes | Sale |
|---|---|
| `Number("12")` | `12` |
| `Number("1.5")` | `1.5` |
| `Number("1,5")` | `NaN` |
| `Number("12 €")` | `NaN` |
| `Number("")` | `0` |

La última es la peor: un hueco vacío cuenta como cero.

### 4 · El bote pintado de negro

Hay un tipo que quiere decir «no preguntes»: **`any`**. Vale para todo, y se deja hacer de todo.

:::{tip} Predice
`toUpperCase` pone un texto en mayúsculas. ¿Qué dirá el compilador si se lo pides a un 17 que está dentro de un `any`?
:::

```{literalinclude} ../programas/02-variables-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/02-variables-4.json","titulo":"El corrector, apagado","etiqueta":"4 · any","idea":"Compila. Y al ejecutarlo…","todo":true,
"notas":{
"1":"Aquí hay un 17, pero la etiqueta dice `any`.",
"2":"`dato` es `any`: el compilador ha dejado de mirar.",
"3":"Y se contagia. Lo que sale de un `any` también es `any`.",
"0":"Ni una queja. No porque esté bien, sino porque nadie ha mirado."},
"corre":{"1":"Se guarda un 17.","2":"Se pide `toUpperCase` a un número. No existe, y el programa se estrella."}}
```

`any` no arregla nada: apaga la luz. A veces te lo encuentras sin haberlo escrito, por ejemplo al leer datos de fuera. En el capítulo 9 verás qué poner en su lugar.

::::{div}
:class: afondo
### 5 · Los números de JavaScript

No hay enteros por un lado y decimales por otro. Todo es `number`, un decimal de 64 bits. Eso trae tres sorpresas:

| Escribes | Sale | Por qué |
|---|---|---|
| `7 / 2` | `3.5` | La división no se queda en el entero |
| `0.1 + 0.2` | `0.30000000000000004` | En binario, 0,1 no es exacto |
| `9007199254740992 + 1` | `9007199254740992` | A partir de ahí ya no caben todos los enteros |

Para la división entera, `Math.trunc(7 / 2)`, que da 3. El resto, con `%`: `7 % 2` da 1.

Y con dinero, una costumbre de toda la vida: cuenta en céntimos, que son enteros.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Que cambie | `let edad = 17` | `edad = 17` | `let mut edad = 17;` |
| Que no cambie | `const edad = 17` | No se puede asegurar | `let edad = 17;` |
| Guardar luego un texto | No compila | Se puede | No compila |
| `2 + "12"` | `"212"` | Error | No compila |
:::

## Conexiones

- En matemáticas también se dice antes: «sea *n* un entero». Desde ahí, todo lo que sigue cuenta con ello.
- Para juntar textos y datos hay algo más cómodo que `+`: las comillas invertidas. `` `${nombre} tiene ${edad}` `` mete los valores en su sitio.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/variables-asignacion","texto":"En Python, una variable es un nombre que se pega a un dato."},
{"libro":"rust","ruta":"/capitulos/variables","texto":"Aquí lo normal es que no cambie, y hay que pedir permiso."},
{"libro":"mojo","ruta":"/capitulos/variables","texto":"La misma deducción, y además se ve cuánto ocupa cada dato."}
]}
```

## La grieta

`nombre`, `edad`, `adulta`: tres variables sueltas que hablan de la misma persona. Con dos personas serían seis. Con una clase entera, un lío.

Lo que va junto debería guardarse junto.

## Ejercicios

1. **¿Qué ha deducido?** Di el tipo de cada una: `let a = 3.5`, `let b = "3.5"`, `let c = 3 > 5` y `const d = 10`.

2. **Dos y doce, bien.** Arregla el programa del apartado 3 para que `total` sea la suma, 14. ¿Qué tipo tendrá ahora `total`?

3. **¿Compila?** Con `let x = 5;` y `const y = 1;`:
   - `x = 5.5`
   - `x = "5"`
   - `y = 2`

4. **Formularios.** Alguien deja vacío el campo «precio» y tú haces `Number(precio)`. ¿Qué sale? ¿Por qué es peligroso?

::::{div}
:class: afondo
5. **La misma ciudad.** `let ciudad = "Vic"` es de tipo `string`, y `const ciudad = "Vic"` es de tipo `"Vic"`. ¿Por qué no es lo mismo?
::::

## Solucionario

1. `number`, `string`, `boolean` y `10`. La última es una constante: el compilador sabe hasta el valor.
2. `const total = entradas + Number(precio);`. Ahora `total` es `number`, y vale 14.
3. La primera, sí: 5.5 también es un `number`. La segunda, no: es un texto. La tercera tampoco: `Cannot assign to 'y' because it is a constant`.
4. Sale `0`. Es peligroso porque no se nota: regalas el producto y nadie ve un error. Con un `NaN`, al menos, se vería.

::::{div}
:class: afondo
5. Porque con `let` puede cambiar mañana a `"Olot"`, y el compilador solo puede prometer que será **un texto**. Con `const` no cambiará nunca, así que promete más.
::::
