---
title: "El visualizador de esta colección"
subtitle: ¿Y si quiero que se vea por dentro?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

De pequeños dibujábamos un muñeco en la esquina de cada hoja de un cuaderno. Uno en cada hoja, un poco distinto. Al pasarlas deprisa, corría.

El cuaderno no sabe nada de correr. Solo tiene **hojas en orden**.

## La pregunta

En este libro has pulsado «Paso ▶» muchas veces. ¿Qué hay detrás de ese botón? ¿El libro está ejecutando el programa?

## La idea

No. El programa **ya se ejecutó**, y alguien hizo una foto en cada línea. El visualizador solo pasa las hojas.

| El cuaderno | El visualizador |
|---|---|
| Dibujar cada hoja | **Grabar**: ejecutar el programa y apuntar cada paso |
| Las hojas en orden | Un archivo con la lista de pasos |
| Por qué hoja vas | El estado: un número, `k` |
| Pasar una hoja | `k += 1`, y pintar |

Por eso dice la verdad: no imita al programa, enseña lo que pasó.

## Construcción

### 1 · El programa

Vamos a enseñar por dentro uno de los programas más viejos que hay. Tiene más de dos mil años, es de Euclides y calcula el máximo común divisor:

```{literalinclude} ../programas/23-visualizador/mcd.ts
:language: typescript
```

:::{tip} Predice
¿Cuántas vueltas da el `while`? ¿Y qué escribe?
:::

### 2 · Qué es una grabación

Otra vez, primero los tipos. Son dos líneas:

```{literalinclude} ../programas/23-visualizador/tipos.ts
:language: typescript
```

En cada paso, qué línea se acaba de ejecutar y cuánto vale cada cosa. Nada más.

### 3 · Grabar

El mismo programa, con un ayudante, `mira`, detrás de cada línea:

```{literalinclude} ../programas/23-visualizador/graba.ts
:language: typescript
```

Al ejecutar `node graba.ts`, escribe `grabacion.json`. Empieza así:

```text
{"codigo":["let a = 48;","let b = 18;", … ],
 "pasos":[{"linea":1,"datos":{"a":"48"}},
          {"linea":2,"datos":{"a":"48","b":"18"}}, … ]}
```

¿Por qué guardar **texto**, con `JSON.stringify`, y no el valor? Prueba a grabar una lista que va creciendo:

```typescript
const notas: number[] = [];
const mismas: number[][] = [];
const fotos: string[] = [];
for (const n of [7, 9]) {
  notas.push(n);
  mismas.push(notas);
  fotos.push(JSON.stringify(notas));
}
console.log(mismas);
console.log(fotos);
```

```text
[ [ 7, 9 ], [ 7, 9 ] ]
[ '[7]', '[7,9]' ]
```

La primera grabación está **mal**: todos los pasos enseñan el final. Hemos guardado dos veces **la misma** lista, y ha seguido creciendo. Es lo del capítulo 3: dos nombres para la misma ficha. Un texto es una foto, y ya no cambia.

### 4 · Pasar las hojas

Y este es el visualizador. Entero:

```{literalinclude} ../programas/23-visualizador/visualizador.mts
:language: typescript
```

Está todo lo que has aprendido, y en su sitio:

| Dónde | Qué | Capítulo |
|---|---|---|
| `get(nombre): unknown` | No sabemos qué llega | 9 |
| `leeGrabacion` y `esPaso` | La frontera, con sus guardianes | 15 |
| `busca<T>` | Un hueco que se llena con la clase | 10 y 19 |
| `let k = 0` | El estado. Es **un número** | 19 |
| `if (paso === undefined)` | `pasos[k]` puede no estar | 8 |
| `import type` | Se borra, y queda un solo archivo | 14 y 18 |

Aquí sí hay un `innerHTML`. Lo que se mete es `PIEZAS`, un texto que hemos escrito nosotros y no cambia nunca. Lo que viene en la grabación entra con `textContent`.

### 5 · Dentro del libro

Este libro está hecho con MyST. Un visualizador es un archivo de JavaScript que exporta `render`. El libro la llama con dos cosas: `el`, el hueco de la página donde va, y `model`, donde están los datos. A ese acuerdo se le llama **anywidget**, y también funciona en los cuadernos de Jupyter.

Lo nuestro acaba en `.mts` para que `tsc` escriba un `.mjs`, que es lo que pide el libro. Se traduce igual que el cuestionario, con `"files": ["visualizador.mts"]`, y se pone en el capítulo así:

````text
```{anywidget} ./web/visualizador.mjs
{"grabacion": { … aquí, lo que hay en grabacion.json … }}
```
````

Y sale esto. Es feo. Y funciona:

```{anywidget} ../widgets/mini.mjs
{"grabacion":{"codigo":["let a = 48;","let b = 18;","while (b !== 0) {","  const resto = a % b;","  a = b;","  b = resto;","}","console.log(a);"],"pasos":[{"linea":1,"datos":{"a":"48"}},{"linea":2,"datos":{"a":"48","b":"18"}},{"linea":3,"datos":{"a":"48","b":"18"}},{"linea":4,"datos":{"a":"48","b":"18","resto":"12"}},{"linea":5,"datos":{"a":"18","b":"18","resto":"12"}},{"linea":6,"datos":{"a":"18","b":"12","resto":"12"}},{"linea":3,"datos":{"a":"18","b":"12"}},{"linea":4,"datos":{"a":"18","b":"12","resto":"6"}},{"linea":5,"datos":{"a":"12","b":"12","resto":"6"}},{"linea":6,"datos":{"a":"12","b":"6","resto":"6"}},{"linea":3,"datos":{"a":"12","b":"6"}},{"linea":4,"datos":{"a":"12","b":"6","resto":"0"}},{"linea":5,"datos":{"a":"6","b":"6","resto":"0"}},{"linea":6,"datos":{"a":"6","b":"0","resto":"0"}},{"linea":3,"datos":{"a":"6","b":"0"}},{"linea":8,"datos":{"a":"6","b":"0"}}]}}
```

Tres vueltas, y un 6.

### 6 · Mirar al que mira

Falta una cosa. Hemos enseñado por dentro el programa de Euclides con un visualizador. Pero **el visualizador también es un programa**.

Aquí está el nuestro, vivo. Pulsa su «Paso ▶» y mira, a cámara lenta, lo que hace por dentro.

```{anywidget} ../widgets/pagina.mjs
{"archivo":"datos/paginas/23-visualizador-visualizador.mjs","titulo":"Un visualizador, dentro de otro","etiqueta":"6 · Por dentro","idea":"Hay dos botones «Paso ▶». El de la página es del que hemos construido. El de arriba, de color, es del que lo está mirando.","toca":"Pulsa el **«Paso ▶» de la página**, el pequeño.",
"notas":{"33": "Han pulsado ◀. El estado baja uno.", "34": "Y ahora, a pintar.", "37": "Han pulsado. El estado **es un número**, y sube uno.", "38": "`k` ya ha cambiado. La página, todavía no.", "22": "`pinta` busca la hoja número `k`.", "23": "¿Hay hoja? El compilador nos ha obligado a preguntarlo.", "24": "Una función pequeña: dice si a una línea le toca la flecha.", "25": "El código entero, con la flecha en su sitio.", "26": "Los datos de esta hoja, de dos en dos: el nombre y lo que vale.", "27": "Se escriben, uno detrás de otro.", "28": "¿Es la primera? Entonces, ◀ se apaga.", "29": "¿Es la última? Entonces se apaga el otro. Por eso `k` nunca se sale."},"fin":"Una vuelta entera: evento, estado, pintar. Vuelve a la página y prueba con ◀."}
```

Un programa que enseña cómo funciona un programa que enseña cómo funciona un programa.

::::{div}
:class: afondo
### 7 · Lo que añaden los de verdad

Los visualizadores del libro hacen esto mismo. La diferencia está en los detalles:

| El nuestro | Los del libro |
|---|---|
| Escribes `mira(…)` a mano | Una herramienta lee el programa y lo pone sola en cada línea |
| Solo graba lo que pasa | También le pregunta **al compilador** qué tipo tiene cada cosa |
| Botones | Además, teclado, pantalla completa y «Predicción» |
| La grabación, en el capítulo | En un archivo aparte, que se descarga cuando hace falta |
| Confías en que esté al día | Una orden vuelve a grabarlo todo y avisa si algo ha cambiado |

La última fila es la que más importa. Un libro que explica un lenguaje se queda viejo sin que nadie lo note. Con esa orden, lo nota.

El código está en [el repositorio](https://github.com/achanesespigares/typescript-acinstitut): las grabadoras, en `herramientas`, y los visualizadores, en `widgets`.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | R |
|---|---|---|---|
| Grabar sin tocar el programa | Añadir `mira` con una herramienta | `sys.settrace` avisa en cada línea | Recorrer las expresiones y evaluarlas una a una |
| Pararse a mirar | `debugger` y el navegador | `breakpoint()` | `browser()` |
:::

## Conexiones

- Euclides funciona porque $\operatorname{mcd}(a, b) = \operatorname{mcd}(b, a \bmod b)$. Vuelve al visualizador y mira `a` y `b` cada vez que la flecha vuelve al `while`: han cambiado, y su máximo común divisor es siempre 6. Lo que no cambia se llama **invariante**.
- Acaba siempre, porque `b` baja en cada vuelta y no puede bajar de 0.
- La película de un programa, estado a estado, tiene un nombre: su **traza**.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Mirar por dentro un programa que falla."},
{"libro":"haskell","ruta":"/capitulos/quickcheck","texto":"Comprobar un invariante con cientos de datos."}
]}
```

## Ejercicios

1. **Tu película.** Graba otro programa: la suma de los números del 1 al 5. ¿Cuántos pasos salen?

2. **Al principio.** Añade un botón que vuelva al primer paso. ¿Qué tres cosas hay que tocar?

3. **¿Y si la grabación está vacía?** Con `"pasos": []`, ¿qué se ve? ¿Dónde lo arreglarías?

4. **Con el teclado.** Haz que las flechas ◀ y ▶ del teclado pasen las hojas, sin salirse por ningún lado.

::::{div}
:class: afondo
5. **Lo que cambia.** Marca con un `*` los datos que no valían lo mismo en el paso anterior.

6. **El invariante.** Usa la grabación para comprobar que el máximo común divisor de `a` y `b` es el mismo en todos los pasos con `linea` 3.
::::

## Solucionario

1. Con este programa:

   ```typescript
   let suma = 0;
   for (let n = 1; n <= 5; n++) {
     suma += n;
   }
   console.log(suma);
   ```

   Si miras después de cada línea y también la última vez que se comprueba el `for`: 1 + 2 · 5 + 1 + 1 = 13.

2. El botón en `PIEZAS`, buscarlo y decir qué hace. `pinta` no se toca:

   ```typescript
   const inicio = busca(el, ".inicio", HTMLButtonElement);
   inicio.addEventListener("click", () => {
     k = 0;
     pinta();
   });
   ```

3. Los botones y un hueco. `pinta` se va por el `return`, y nadie dice nada. En la frontera, que es quien decide qué es una grabación: `if (pasos.length === 0) throw new Error("No hay ningún paso");`.

4. Se reaprovechan los botones. Un botón apagado no hace caso a `click()`, así que los bordes ya están resueltos:

   ```typescript
   el.tabIndex = 0;
   el.addEventListener("click", () => el.focus());
   el.addEventListener("keydown", (e) => {
     if (e.key === "ArrowRight") sigue.click();
     if (e.key === "ArrowLeft") atras.click();
   });
   ```

   Las dos primeras líneas las hemos aprendido probando. Al llegar al final, «Paso ▶» se apaga **y se queda con el teclado**: la flecha ◀ ya no hacía nada. Por eso, después de cada pulsación, el teclado pasa al recuadro entero.

::::{div}
:class: afondo
5. Dentro de `pinta`, con el paso de antes a mano:

   ```typescript
   const antes = pasos[k - 1]?.datos ?? {};
   datos.textContent = parejas
     .map(([n, v]) => n + " = " + v + (antes[n] === v ? "" : " *"))
     .join(" · ");
   ```

6. Es una prueba, y los datos son la grabación:

   ```typescript
   const mcd = (a: number, b: number): number => (b === 0 ? a : mcd(b, a % b));
   const salen = grabacion.pasos
     .filter((p) => p.linea === 3)
     .map((p) => mcd(Number(p.datos["a"]), Number(p.datos["b"])));
   console.log(salen);
   ```

   ```text
   [ 6, 6, 6, 6 ]
   ```
::::

## Y ahora

Empezaste con una barra de pan y un `preco` mal escrito. Has acabado escribiendo el visualizador que te lo enseñaba.

Para seguir:

- **Haz algo tuyo.** Un cuestionario para tu clase, un marcador, un calendario. Pequeño, y que lo use alguien.
- **El manual oficial**, en [typescriptlang.org](https://www.typescriptlang.org/docs/). Ahora se entiende.
- **Otro lenguaje.** En [la comparativa](https://mirar-y-ver.antonychanes.com) puedes ver en qué se parecen y elegir por lo que quieras hacer.

El compilador mira tu programa antes que nadie. Ahora, cuando te diga algo, sabrás qué está viendo.
