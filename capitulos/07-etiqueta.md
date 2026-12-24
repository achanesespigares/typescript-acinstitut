---
title: "Uniones con etiqueta"
subtitle: ¿Cuál de las tres es?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Día de mudanza. Treinta cajas de cartón, todas iguales por fuera.

Quien ha escrito «COCINA» en un lado de la caja no necesita abrirla para saber dónde va.

## La pregunta

En una tienda se paga de tres maneras. En efectivo apuntas cuánto te dan. Con tarjeta, el número. Por el móvil, el teléfono.

Las tres son objetos. `typeof` contesta `"object"` a las tres. ¿Cómo las distinguimos?

## La idea

Escribiendo el nombre en la caja.

| En la mudanza | En TypeScript |
|---|---|
| «COCINA» en la caja | Un campo fijo: `tipo: "efectivo"` |
| Leer la caja | `pago.tipo === "efectivo"` |
| Lo que hay dentro | Los demás campos, distintos en cada una |

A esto se le llama **unión con etiqueta**. En los libros en inglés, *discriminated union*.

## Construcción

### 1 · Tres maneras de pagar

Los tres tipos llevan un campo `tipo`, cada uno con su palabra. Lo demás es distinto.

:::{tip} Predice
Queremos las cuatro últimas cifras de la tarjeta. ¿Qué dirá el compilador?
:::

```{literalinclude} ../programas/07-etiqueta-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/07-etiqueta-1.json","titulo":"Tres cajas cerradas","etiqueta":"1 · Sin leer","idea":"Cada ficha es una manera de pagar.",
"notas":{"7":"Puede ser cualquiera de las tres. Nadie ha leído la etiqueta."},
"traduce":"No todos los pagos tienen `numero`. El de efectivo, por ejemplo, no."}
```

### 2 · Leer la etiqueta

`tipo` lo tienen las tres. Así que por eso sí se puede preguntar.

```{literalinclude} ../programas/07-etiqueta-2.ts
:language: typescript
```

:::{tip} Predice
Activa «Predicción» y toca las fichas que caen en cada línea. En la 13 nadie ha preguntado por el móvil.
:::

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/07-etiqueta-2.json","titulo":"Una palabra basta","etiqueta":"2 · pago.tipo","idea":"Se pregunta por un campo, y cae la ficha **entera**.",
"notas":{
"7":"Tres posibilidades. Se lee la etiqueta: ¿pone «efectivo»?",
"8":"Es la de efectivo. Tiene `entregado`, y se puede usar.",
"10":"El efectivo ya se fue. ¿Pone «tarjeta»?",
"11":"Tarjeta: ya hay `numero`.",
"13":"Ni efectivo ni tarjeta. Es el móvil, y tiene `telefono`."},
"corre":{
"1":"Los `type` no hacen nada al ejecutar.","2":"Este tampoco.","3":"Ni este.","4":"Ni este.","6":"Se aprende la función.",
"16":"Paga con tarjeta.","17":"Paga con el móvil.",
"7":["La etiqueta pone «tarjeta». No es efectivo.","La etiqueta pone «movil». No es efectivo."],
"10":["¿Tarjeta? Sí: entra.","¿Tarjeta? No."],
"11":"Las cuatro últimas cifras.","13":"Queda el móvil."}}
```

Has preguntado por una palabra. Y el compilador ha entendido **qué campos hay**: en la línea 11 sabe que existe `numero`.

Escribe `pago.` en tu editor dentro de cada `if`. Te ofrecerá campos distintos.

### 3 · El día que llega el bono

Un año después, la tienda acepta bonos regalo. Alguien añade el tipo `Bono`. Y se olvida del recibo.

Esta vez el recibo está escrito con `switch`, que es la manera de preguntar por la misma cosa muchas veces: «según lo que ponga en `tipo`…».

:::{tip} Predice
Nadie ha tocado la función, y ayer compilaba. ¿Qué ficha quedará en pie al salir del `switch`?
:::

```{literalinclude} ../programas/07-etiqueta-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/07-etiqueta-3.json","titulo":"Una ficha sin atender","etiqueta":"3 · Falta un caso","idea":"El compilador lee la función entera y después protesta.","alFinal":true,
"notas":{
"8":"Ahora son cuatro. ¿Qué pone en la etiqueta?",
"10":"Efectivo: atendido.","12":"Tarjeta: atendida.","14":"Móvil: atendido.",
"16":"Aquí se sale del `switch`. Y `Bono` **sigue en pie**: a nadie se le ha ocurrido qué hacer con él."},
"traduce":"A la función le falta un `return` al final. Promete un texto, y hay un camino por el que no devuelve nada: el del bono."}
```

Esta es la razón por la que tanta gente usa uniones con etiqueta. Añades un caso en **un** sitio, y el compilador te lleva a los que se han quedado cortos.

Eso sí: ha avisado porque la función **prometía** un `string`. Sin poner lo que devuelve, el compilador apunta «un texto o `undefined`», y calla.

### 4 · Una pantalla que no puede mentir

Una app pide las notas por internet. Mientras llegan, está cargando. Luego llegan, o falla.

Podríamos guardarlo en un solo objeto:

```typescript
type Estado = { cargando: boolean; notas?: number[]; motivo?: string };
```

Pero así se puede escribir `{ cargando: true, notas: [9], motivo: "sin conexión" }`. Cargando, con notas y con error, todo a la vez. ¿Qué enseñas?

Con etiquetas, eso **no se puede ni escribir**:

```{literalinclude} ../programas/07-etiqueta-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/07-etiqueta-4.json","titulo":"Una cosa cada vez","etiqueta":"4 · Estados","idea":"Fíjate en la línea 14, a la salida del `switch`.",
"notas":{
"6":"Está cargando, está listo o ha fallado. Una sola.",
"8":"Cargando: no hay notas que enseñar, y tampoco se pueden pedir.",
"10":"Listo: aquí sí hay `notas`.",
"12":"Fallo: aquí hay un `motivo`.",
"14":"Han caído **todas**. Aquí no se puede llegar, y por eso no falta ningún `return`. A «ninguna ficha» se le llama `never`."},
"corre":{
"1":"Al ejecutar, los `type` no hacen nada.","2":"Este tampoco.","3":"Ni este.","5":"Se aprende la función.",
"16":"Primero, cargando.","17":"Después, listo, con dos notas.",
"6":["La etiqueta pone «cargando».","La etiqueta pone «listo»."],
"8":"No hay más que decir.","10":"Dos notas."}}
```

Diseña los tipos para que lo imposible no quepa. Te ahorras preguntar por ello.

::::{div}
:class: afondo
### 5 · Cuando no hay etiqueta

A veces los objetos no son tuyos y no llevan `tipo`. Se puede preguntar si **tienen** un campo:

```typescript
type Circulo = { radio: number };
type Rectangulo = { base: number; altura: number };

function area(f: Circulo | Rectangulo): number {
  if ("radio" in f) {
    return Math.PI * f.radio ** 2;
  }
  return f.base * f.altura;
}
```

`"radio" in f` tumba la ficha del rectángulo. Funciona, pero es más frágil. El día que alguien añada una `Esfera`, que también tiene `radio`, la pregunta ya no distingue. Una etiqueta sí.

La etiqueta tampoco tiene que llamarse `tipo` ni ser un texto. Vale cualquier campo común con un valor fijo en cada una: `ok: true` y `ok: false`, por ejemplo.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Rust | Haskell |
|---|---|---|---|
| Las posibilidades | Varios `type` con un campo `tipo` | `enum Pago { Efectivo(f64), … }` | `data Pago = Efectivo Double \| …` |
| Quién pone la etiqueta | Tú, a mano | El lenguaje | El lenguaje |
| Mirar cuál es | `switch (pago.tipo)` | `match pago` | `case pago of` |
| Si falta un caso | No compila, si prometiste qué devuelves | No compila | Compila; avisa si pides los avisos (`-Wall`) |
:::

## Conexiones

- En álgebra es la **unión disjunta**: juntas conjuntos y a cada elemento le apuntas de cuál viene. Así nunca se confunden, aunque se parezcan.
- Un mensaje de una app es casi siempre esto: «ha entrado alguien», «ha escrito algo», «se ha ido». Cada uno con sus datos y su etiqueta.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/capitulos/enum","texto":"La etiqueta la pone el lenguaje, y match obliga a atender todos los casos."},
{"libro":"haskell","ruta":"/capitulos/maybe-either","texto":"Either: una cosa o la otra, cada una con su nombre."},
{"libro":"python","ruta":"/capitulos/diccionarios","texto":"Un objeto de JavaScript se parece mucho a un diccionario."}
]}
```

## La grieta

Una etiqueta va muy bien para elegir entre tres cosas distintas.

Pero hay un caso mucho más corriente. Un alumno tiene nombre, y **a veces** tiene tutor. No son dos clases de alumno: es un dato que puede faltar.

¿Hace falta montar todo esto para un hueco?

## Ejercicios

1. **Figuras.** Con `Circulo` (`tipo: "circulo"`, `radio`) y `Cuadrado` (`tipo: "cuadrado"`, `lado`), escribe `area`.

2. **Una más.** Añade `Rectangulo` a tu ejercicio 1, sin tocar `area`. ¿Qué dice el compilador? Arréglalo.

3. **¿Qué falla aquí?** ¿Por qué esta unión no sirve para distinguir?

   ```typescript
   type Perro = { tipo: string; raza: string };
   type Gato = { tipo: string; color: string };
   ```

4. **Lo imposible.** Una puerta puede estar abierta, cerrada o cerrada con llave, y si está con llave hay que saber quién la tiene. Escribe los tipos de manera que no se pueda decir «abierta, y la llave la tiene Ana».

::::{div}
:class: afondo
5. **Bien o mal.** Escribe `divide(a, b)`, que devuelve `{ ok: true, valor }` o `{ ok: false, motivo }`. Después úsala para escribir el resultado de 10 entre 0.
::::

## Solucionario

1. Preguntando por la etiqueta:

   ```typescript
   type Circulo = { tipo: "circulo"; radio: number };
   type Cuadrado = { tipo: "cuadrado"; lado: number };

   function area(f: Circulo | Cuadrado): number {
     switch (f.tipo) {
       case "circulo":
         return Math.PI * f.radio ** 2;
       case "cuadrado":
         return f.lado ** 2;
     }
   }
   ```

2. Dice lo mismo que con el bono: que a la función le falta un `return` al final. Se arregla con su caso: `case "rectangulo": return f.base * f.altura;`.
3. La etiqueta es `string`: cualquier texto. Un perro podría llevar escrito «gato», así que leerla no tumba ninguna ficha. Tiene que ser una palabra fija: `tipo: "perro"` y `tipo: "gato"`.
4. La llave solo existe en el tipo que la necesita:

   ```typescript
   type Puerta =
     | { estado: "abierta" }
     | { estado: "cerrada" }
     | { estado: "con llave"; quien: string };
   ```

::::{div}
:class: afondo
5. La etiqueta es `ok`:

   ```typescript
   type Division = { ok: true; valor: number } | { ok: false; motivo: string };

   function divide(a: number, b: number): Division {
     if (b === 0) {
       return { ok: false, motivo: "No se puede dividir entre 0" };
     }
     return { ok: true, valor: a / b };
   }

   const r = divide(10, 0);
   console.log(r.ok ? r.valor : r.motivo);
   ```

   Escribe `No se puede dividir entre 0`. Y nadie puede usar `r.valor` sin haber mirado antes `r.ok`.
::::
