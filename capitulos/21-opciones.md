---
title: "Configurar el compilador"
subtitle: ¿Cuánto quieres que mire?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} A fondo
Este capítulo se puede dejar para la segunda lectura. Si tienes prisa, copia la configuración del apartado 3.
:::

## Punto de partida

Un coche avisa si dejas las luces puestas, si no llevas el cinturón, si te sales del carril.

Algunos avisos los puedes quitar. ¿Los quitarías?

## La pregunta

Al compilador se le puede decir cuánto tiene que mirar. ¿Dónde se dice? ¿Y qué conviene poner?

## La idea

Se escribe en un archivo, `tsconfig.json`, en la carpeta del proyecto. Así no hay que repetirlo cada vez, y todos los que trabajen en él tienen **los mismos avisos**.

Con ese archivo, basta escribir `npx tsc`.

## Construcción

### 1 · Los interruptores

Este programa tiene seis fallos. Ninguno se ve a simple vista, y todos son de los que pasan.

:::{tip} Predice
Quítalos todos. ¿Cuántos fallos ve el compilador? Después, ponlos de uno en uno.
:::

```{anywidget} ../widgets/opciones.mjs
{"archivo":"datos/opciones/21-opciones-1.json","titulo":"El mismo programa, otros ojos","etiqueta":"1 · Cinco opciones","idea":"Empieza como viene TypeScript 7: solo con `strict`. Pon y quita.","puestas":["strict"],
"dice":{"strict":"El principal. Ni `any` a escondidas ni huecos sin mirar. **Ya viene puesto.**",
"noUncheckedIndexedAccess":"No se fía de las listas: `notas[0]` puede no estar.",
"exactOptionalPropertyTypes":"Con `?`, un campo puede faltar. Pero no puede estar **y** valer `undefined`.",
"noImplicitReturns":"Si un camino devuelve algo, todos.",
"noUnusedLocals":"Avisa de lo que has escrito y no usas."},
"explica":{"7006":"No has dicho qué es `nombre`. Sin eso sería un `any`, y dejaría de mirar.","2322:18":"`tutor` dice que es un texto, y vale `null`.","2322:6":"La lista puede estar vacía. Entonces no hay ningún número que devolver.","2375":"`apodo` puede no estar. Lo que no puede es estar y valer `undefined`.","7030":"Con la talla L devuelve 12. Con las demás, nada.","6133":"`iva` está escrito y no se usa. ¿Se te ha olvidado sumarlo?"}}
```

Prueba esto: deja puesto `noUncheckedIndexedAccess` y quita `strict`. El error de la línea 6 desaparece. Sin `strict`, el compilador ni siquiera distingue «un número» de «un número o nada», así que no tiene cómo avisar. **Unas opciones se apoyan en otras.**

### 2 · Cuáles poner

| Opción | ¿La pongo? |
|---|---|
| `strict` | Siempre. En TypeScript 7 ya viene; en proyectos viejos, mira que nadie la haya quitado |
| `noUncheckedIndexedAccess` | Sí, en proyectos nuevos. Obliga a preguntar más, y casi siempre tiene razón |
| `noImplicitReturns` | Sí |
| `noUnusedLocals` | Va a gustos. Molesta mientras escribes; muchos lo dejan para una herramienta aparte |
| `exactOptionalPropertyTypes` | Si te lo puedes permitir. Algunas librerías no están preparadas |

En el capítulo 3 pensabas qué se gana y qué se pierde con `noUncheckedIndexedAccess`. Si creas un proyecto con `npx tsc --init`, ya viene puesta.

### 3 · Para empezar

Un proyecto que se ejecuta con Node:

```json
{
  "compilerOptions": {
    "target": "es2024",
    "module": "nodenext",
    "types": ["node"],
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true
  }
}
```

| Línea | Para qué |
|---|---|
| `target` | Qué JavaScript entiende quien lo va a ejecutar |
| `module` | Qué reglas siguen los `import` |
| `types` | Que conozca lo que trae Node. Hay que instalarlo: `npm install -D @types/node` |
| `noEmit` | Solo comprobar. Los tipos ya los borra Node |
| `allowImportingTsExtensions` | Deja escribir `"./notas.ts"` |
| `verbatimModuleSyntax` | Te obliga a poner `type` al importar tipos (capítulo 18) |
| `erasableSyntaxOnly` | Prohíbe lo que no se puede borrar, como `enum` (capítulo 14) |

Para una página, parte de la configuración del capítulo 19 y añádele las tres últimas líneas de esta.

### 4 · Un solo botón

Dos vigilantes, dos órdenes. Mejor una. En `package.json`:

```json
{
  "type": "module",
  "scripts": {
    "tipos": "tsc",
    "pruebas": "node --test",
    "comprueba": "npm run tipos && npm run pruebas"
  }
}
```

Con `npm run comprueba` se miran los tipos y se pasan las pruebas. El `&&` quiere decir «y si ha ido bien, lo siguiente».

El paso que cambia un proyecto es que esto se ejecute **solo**, cada vez que alguien suba un cambio. En GitHub se hace con *Actions*.

### 5 · Un proyecto que ya existe

Nadie pasa mil archivos de JavaScript a TypeScript en una tarde. Se puede ir poco a poco:

1. **Un archivo.** Escribe `// @ts-check` en la primera línea de un `.js`. El compilador lo mira en tu propio editor, sin cambiarle nada más.
2. **Con pistas.** En JavaScript, los tipos se pueden poner en un comentario:

   ```javascript
   // @ts-check

   /** @param {number} n */
   function doble(n) {
     return n * 2;
   }
   doble("2");
   ```

   Aquí ya avisa: un texto no es un número.
3. **La mezcla.** Con `allowJs`, los `.js` y los `.ts` conviven. Pasa primero los que no dependen de nadie: los del fondo del dibujo del capítulo 18.
4. **Apretar.** Si `strict` da quinientos errores, quítalo, y ponlo carpeta a carpeta. Lo importante es que el número **baje**, y que lo nuevo nazca estricto.

### 6 · Callar un aviso

A veces el compilador no tiene razón, o no tienes tiempo. De mejor a peor:

| | Qué hace |
|---|---|
| Una pregunta más | Lo arregla. Mira siempre esto primero |
| `// @ts-expect-error · el motivo` | Calla **esa línea**, y avisa el día que ya no haga falta |
| `// @ts-ignore` | Calla esa línea, para siempre |
| `any` | Calla todo lo que toque ese dato |
| Quitar la opción | Calla el proyecto entero |

Y escribe el motivo. Quien lo lea dentro de un año no sabrá por qué. Probablemente serás tú.

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| El archivo | `tsconfig.json` | `pyproject.toml` | `Cargo.toml` |
| El modo estricto | `strict` | `mypy --strict` | No se puede quitar |
| Callar una línea | `// @ts-expect-error` | `# type: ignore` | `#[allow(…)]`, solo para avisos |
| Buscar despistes | ESLint | Ruff | Clippy |
:::

## Conexiones

- Es elegir los axiomas. Con menos, se puede «demostrar» que casi todo vale. Con más, algunas cosas dejan de pasar, y lo que pasa vale más.
- Un error que sale al escribir cuesta un minuto. El mismo error en manos de un cliente cuesta una tarde. Los interruptores mueven errores **hacia la izquierda**, donde son baratos.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/capitulos/sanitizers","texto":"En C, los interruptores que hacen visibles los fallos de memoria."},
{"libro":"cpp","ruta":"/capitulos/pruebas","texto":"Pruebas y avisos del compilador, en C++."}
]}
```

## La grieta

Ya lo tienes todo: tipos, frontera, espera, módulos, página, pruebas y configuración.

Cada cosa la hemos visto por separado, en un ejemplo pequeño. Falta lo más difícil, y lo más divertido: **juntarlas**.

## Ejercicios

1. **¿Quién lo ve?** Di qué opción caza cada uno: `const x: string = undefined`; una variable que no se usa; `lista[3].toFixed()`; `function f(a) {}`.

2. **Dos y una.** ¿Por qué no sirve de nada poner `noUncheckedIndexedAccess` sin `strict`?

3. **Arréglalos.** Corrige los seis fallos del programa del apartado 1.

4. **¿Cuál usarías?** Una librería que has instalado tiene mal un tipo. Sabes que la llamada es correcta y el compilador protesta. Es una sola línea.

## Solucionario

1. `strict`, `noUnusedLocals`, `noUncheckedIndexedAccess` y `strict`.
2. Esa opción convierte `number` en `number | undefined`. Sin `strict`, para el compilador esas dos cosas son la misma.
3. Una manera:

   ```typescript
   function saluda(nombre: string): string {
     return "Hola, " + nombre;
   }

   function primera(notas: number[]): number | undefined {
     return notas[0];
   }

   function precio(talla: string): number {
     return talla === "L" ? 12 : 10;
   }

   type Ficha = { nombre: string; apodo?: string };
   const ana: Ficha = { nombre: "Ana" };
   const tutor: string | null = null;

   console.log(saluda(ana.nombre), primera([]), precio("S"), tutor);
   ```

   Lo del `iva` no lo puede arreglar el compilador. Hay que preguntarse si sobraba o si faltaba sumarlo.
4. `// @ts-expect-error`, con el motivo. Cuando arreglen la librería, el compilador te avisará de que ya puedes quitarlo.
