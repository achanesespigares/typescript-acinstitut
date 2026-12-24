---
title: "Datos de fuera: la frontera"
subtitle: ¿Y quién comprueba lo que llega?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En un aeropuerto te piden el pasaporte **una vez**, en la frontera. Después, dentro, nadie te lo vuelve a pedir en cada tienda.

Funciona porque hay una frontera, y porque nadie entra por otro lado.

## La pregunta

Al ejecutar no quedan tipos. Y los datos de fuera llegan como llegan.

¿Dónde se comprueban? ¿Y cómo se entera el compilador de que ya están comprobados?

## La idea

| En el aeropuerto | En el programa |
|---|---|
| Quien llega de fuera | `unknown` |
| El control | Una función que **mira de verdad** |
| Pasaporte en regla | `Pedido`, con su tipo |
| No pasa | Un mensaje que dice por qué |
| Dentro ya no te lo piden | El resto del programa se fía |

¿Qué es «de fuera»? Todo lo que no ha escrito tu programa: formularios, archivos, `JSON.parse`, lo que contesta un servidor, lo que guardaste ayer en el navegador.

## Construcción

### 1 · Fiarse

Llega un pedido en texto. Alguien ha escrito las unidades entre comillas.

:::{tip} Predice
Un pan más de los que piden: `unidades + 1`. ¿Qué tipo tiene `total`, y cuánto vale?
:::

```{literalinclude} ../programas/15-frontera-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/15-frontera-1.json","titulo":"Dice una cosa y hay otra","etiqueta":"1 · as Pedido","idea":"Mira `total` en los dos modos.","variables":["pedido","total"],"todo":true,
"notas":{"1":"Así tendría que ser un pedido.","3":"Un texto que ha llegado de fuera.","4":"`as Pedido`: «confía en mí».","5":"Y confía. Para él, `pedido.unidades` es un número.","6":"Un número más uno: `total` es un `number`. Ni una queja.","0":"Todo en orden… sobre el papel."},
"corre":{"1":"El `type` no hace nada.","3":"El texto.","4":"Se convierte en un objeto. Nadie mira si es un pedido.","5":"Mira las comillas: `unidades` es `\"2\"`, un texto.","6":"`total` es `\"21\"`. El tipo decía `number`.","0":"Veintiún panes, en vez de tres."}}
```

### 2 · Un control de pasaportes

La función del control hace dos cosas. Mira de verdad, al ejecutar. Y su cartel le cuenta al compilador lo que significa el «sí»:

`x is Pedido` se lee «si devuelvo `true`, es que x **es un Pedido**».

```{literalinclude} ../programas/15-frontera-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/15-frontera-2.json","titulo":"Con el pasaporte en regla","etiqueta":"2 · x is Pedido","idea":"El segundo pedido lleva las unidades entre comillas.","variables":["dato"],
"notas":{"11":"Recién llegado: `unknown`. No se le deja hacer nada.","12":"Ha pasado el control. Aquí es un `Pedido`, y se puede usar.","14":"No ha pasado. Sigue siendo un desconocido."},
"corre":{"1":"El `type` no hace nada.","3":"Se aprende el control.","9":"Se aprende `atiende`.","17":"El primer pedido.","18":"El segundo.","10":["Se lee el texto.","Se lee el texto."],
"11":["`unidades` es 2. A ver qué dice el control.","`unidades` es `\"2\"`, con comillas."],
"4":["¿Es un objeto? ¿Tiene `producto`, y es un texto? ¿Tiene `unidades`, y es un número? Todo que sí.","Todo que sí… menos lo último. Es un texto."],
"12":"Dentro. 2 más 1 son 3.","14":"Fuera."}}
```

Fíjate en `const dato: unknown`. Es la mitad del truco. `JSON.parse` devuelve `any`, que se cuela en cualquier parte. Con `unknown` no hay manera de saltarse el control: sin pasar por él no compila.

### 3 · Decir por qué

Un «no» a secas ayuda poco. Es más útil preguntar cosa por cosa y contestar cuál ha fallado.

```{literalinclude} ../programas/15-frontera-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/15-frontera-3.json","titulo":"Cada pregunta enseña algo","etiqueta":"3 · Paso a paso","idea":"Cuatro datos. Mira en qué pregunta cae cada uno.","variables":["dato"],
"notas":{"4":"No se sabe nada.","5":"Ni siquiera es un objeto.","7":"Es un `object`. Algo es algo.","8":"O no tiene `producto`, o no es un texto.","10":"Ahora sabe que tiene un campo `producto`.","11":"Con `unidades` pasa algo.","13":"Tiene los dos campos, y se ha comprobado qué hay en cada uno."},
"corre":{"1":"El `type` no hace nada.","3":"Se aprende la función.","16":"Primero, un 7.","17":"Un pedido sin producto.","18":"Uno con comillas.","19":"Y uno bueno, con un campo de más: `clave`.",
"4":["¿Es un objeto? No.","¿Es un objeto? Sí.","¿Es un objeto? Sí.","¿Es un objeto? Sí."],"5":"Fuera, y sabemos por qué.",
"7":["¿Tiene un producto? No.","¿Tiene un producto? Sí.","¿Tiene un producto? Sí."],"8":"Fuera.",
"10":["¿Son un número las unidades? No.","¿Son un número las unidades? Sí."],"11":"Fuera.",
"13":"Se hace un pedido **nuevo**, solo con lo que se ha mirado. La `clave` se queda en la puerta."}}
```

La línea 13 no devuelve `dato`: copia los dos campos. Así no entra nada de más. ¿Recuerdas el correo que se quedaba dentro, en el capítulo 11? Esta es la manera de dejarlo fuera de verdad.

### 4 · Una sola vez, en la puerta

El control va **en la entrada**, y en ningún sitio más:

```text
   fuera                 │   dentro
   ──────────────────────┼──────────────────────────────
   texto, unknown   ──▶ lee() ──▶  Pedido ──▶ total(), factura(), avisa()…
                         │         (ya no preguntan nada)
```

Si te ves comprobando lo mismo en cinco funciones, falta una frontera.

### 5 · Las fronteras de cada día

| De dónde viene | Lo que te dan | Ojo con |
|---|---|---|
| `JSON.parse(texto)` | `any` | Puede fallar: va dentro de un `try` |
| Un servidor: `await respuesta.json()` | `any` | Mira antes `respuesta.ok` |
| Un formulario | Siempre texto | `Number("")` da 0, y `Number("dos")` da `NaN` |
| Lo guardado en el navegador | `string \| null` | Lo guardó una versión vieja de tu programa |

A los `any`, ponles `: unknown` nada más recibirlos.

::::{div}
:class: afondo
### 6 · Un control que miente

El compilador se cree lo que pone el cartel. **No comprueba** que la función mire bien:

```{literalinclude} ../programas/15-frontera-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/15-frontera-4.json","titulo":"El guardia dormido","etiqueta":"6 · A fondo","idea":"El control solo mira si no es `null`.","variables":["dato"],
"notas":{"8":"Un desconocido.","9":"El control ha dicho que sí, y el compilador se lo cree: `Pedido`."},
"corre":{"1":"El `type` no hace nada.","3":"Se aprende el control.","7":"Llega un 7.","8":"¿Es un pedido?","4":"7 no es `null`. Pasa.","9":"Un 7 no tiene `producto`."}}
```

Es la parte más delicada de todo el programa. Merece sus propias pruebas, y las haremos en la parte V.

### 7 · Que lo escriba otro

Con dos campos se hace a mano. Con treinta, no. Hay librerías para esto, y la más usada es **Zod**. Describes la forma **una vez**, con código que existe al ejecutar, y el tipo sale de ahí:

```typescript
import { z } from "zod";

const Pedido = z.object({ producto: z.string(), unidades: z.number() });
type Pedido = z.infer<typeof Pedido>;

const r = Pedido.safeParse(JSON.parse('{ "producto": "pan", "unidades": "2" }'));
if (r.success) {
  console.log(r.data.unidades + 1);
} else {
  console.log(r.error.issues[0].path, r.error.issues[0].message);
}
```

Contesta que en `unidades` esperaba un número y ha llegado un texto. Y `z.infer` ya no tiene secretos para ti: es un tipo que se calcula, como los de la parte III.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Lo que llega | `unknown` | Un `dict` con lo que sea | Un texto |
| A mano | `x is Pedido` | `isinstance`, campo a campo | `match` |
| Con librería | Zod | Pydantic | Serde |
| Si te lo saltas | Falla lejos, o no falla | Falla lejos, o no falla | No compila: hay que convertirlo |
:::

## Conexiones

- Es el dominio de una función. En √x, primero miras si x ≥ 0, y después operas sin volver a pensarlo.
- El lema se dice mucho en inglés: *parse, don't validate*. No te limites a mirar si está bien: **conviértelo** en algo que ya no pueda estar mal.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"sql","ruta":"/capitulos/restricciones","texto":"La frontera de una base de datos: lo que la tabla no deja entrar."},
{"libro":"python","ruta":"/capitulos/ficheros","texto":"Leer un archivo, donde puede haber cualquier cosa."},
{"libro":"haskell","ruta":"/capitulos/io","texto":"Un lenguaje que separa en los tipos lo de dentro y lo de fuera."}
]}
```

## La grieta

Hemos dicho «lo que contesta un servidor» como si ya estuviera ahí.

Pero un servidor tarda. Un segundo, tres, o no contesta nunca. ¿Qué hace el programa mientras tanto? ¿Se queda parado mirando?

## Ejercicios

1. **¿Dentro o fuera?** Di cuáles necesitan control: el resultado de una función tuya, lo que escribe alguien en una casilla, una constante de tu programa, un archivo que tu programa guardó ayer.

2. **Un punto.** Escribe `esPunto(x: unknown): x is { x: number; y: number }`.

3. **Una lista.** Escribe `esListaDeTextos(x: unknown): x is string[]`. Pista: las listas tienen `every`.

4. **La nota de la casilla.** Escribe `leeNota(texto: string): number | undefined`. Tiene que ser un número entre 0 y 10. ¿Qué haces con la casilla vacía?

::::{div}
:class: afondo
5. **Una lista de pedidos.** Con el `esPedido` del apartado 2, escribe `esListaDePedidos`.
::::

## Solucionario

1. La segunda y la cuarta. El archivo de ayer también es de fuera: puede haberlo tocado alguien, o ser de una versión anterior.
2. Con las preguntas de siempre:

   ```typescript
   function esPunto(x: unknown): x is { x: number; y: number } {
     return typeof x === "object" && x !== null
       && "x" in x && typeof x.x === "number"
       && "y" in x && typeof x.y === "number";
   }
   ```

3. Primero, que sea una lista. Después, todos sus elementos:

   ```typescript
   function esListaDeTextos(x: unknown): x is string[] {
     return Array.isArray(x) && x.every((t) => typeof t === "string");
   }
   ```

4. La vacía hay que mirarla aparte, porque `Number("")` da 0, y no es lo mismo un cero que nada:

   ```typescript
   function leeNota(texto: string): number | undefined {
     if (texto.trim() === "") {
       return undefined;
     }
     const n = Number(texto.replace(",", "."));
     return n >= 0 && n <= 10 ? n : undefined;
   }
   ```

   Con `"diez"`, `n` es `NaN`. Compararlo con lo que sea da `false`, así que también sale `undefined`.

::::{div}
:class: afondo
5. Un control que usa otro: `return Array.isArray(x) && x.every(esPedido);`, con el cartel `x is Pedido[]`.
::::
