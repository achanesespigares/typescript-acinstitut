---
title: "Esperar: promesas y async"
subtitle: ¿Qué hago mientras no contesta?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Pides una hamburguesa y te dan un aparatito que vibrará cuando esté lista. No es una hamburguesa. Pero con él puedes buscar mesa, hablar, mirar el móvil.

Quien no lo entiende intenta morder el aparatito.

## La pregunta

Pedir algo a un servidor tarda. ¿Qué te devuelve una función que **todavía no tiene** lo que le has pedido?

## La idea

| En la hamburguesería | En TypeScript |
|---|---|
| El aparatito | `Promise<number>` |
| Lo que te darán | `number` |
| Esperar a que vibre | `await` |
| «Se ha acabado la carne» | La promesa **falla** |
| Alguien que sabe esperar | Una función `async` |

`Promise` es un tipo con hueco, como los del capítulo 10. `Promise<number>` se lee «te debo un número».

## Construcción

### 1 · Morder el aparatito

`pide` hace como si preguntara a un servidor: contesta la nota, pero tarda. Por dentro usa `setTimeout`, que es «avísame dentro de tantos milisegundos».

No hace falta que entiendas `new Promise` ahora. Mira el cartel: devuelve `Promise<number>`.

```{literalinclude} ../programas/16-esperar-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/16-esperar-1.json","titulo":"Esto no es una nota","etiqueta":"1 · Sin esperar","idea":"Primero, el compilador. Después, lo que se ha evitado.","variables":["nota"],"conError":true,"todo":true,
"notas":{"1":"Las notas que tiene «el servidor».","3":"Promete un número… más tarde.","4":"Dentro se fabrica la promesa.","5":"Y se pone el aviso.","9":"Se pide la nota de Ana.","10":"`nota` es una `Promise<number>`. Un aparatito, no una nota."},
"traduce":"A una promesa no se le puede sumar 1. Falta esperarla.",
"corre":{"1":"Las notas.","3":"Se aprende la función.","9":"Se pide la de Ana.","4":"Se fabrica la promesa.","5":"Avísame dentro de 300 ms.","10":"No han pasado los 300 ms. Hay una promesa pendiente: `pending`.","0":"Ha sumado 1 a un aparatito. En JavaScript, este error se ve en muchas páginas web."}}
```

Es de los errores que más agradecerás que te cace el compilador.

### 2 · Esperar

`await` espera a que la promesa se cumpla y te da lo que hay dentro. Solo se puede usar en una función `async`, o suelto en un módulo (los verás en el capítulo 18).

Vamos a pedir tres notas. Tardan 300, 500 y 200 milésimas de segundo.

:::{tip} Predice
¿Cuánto tardará en total?
:::

```{literalinclude} ../programas/16-esperar-2.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/16-esperar-2.json","vista":"reloj","titulo":"Una detrás de otra","etiqueta":"2 · await","idea":"Cada barra es una petición. Compara cuándo empieza cada una.","rotulos":["Ana","Leo","Eva"],"salta":[1,4,5],
"notas":["Se llama a `media`.",
"Se pide la de Ana, y se espera. Leo y Eva ni siquiera se han pedido.",
"A los 300 ms llega la de Ana.",
"Ahora sí se pide la de Leo. Y a esperar otra vez.",
"Llega a los 800.",
"Y por fin, la de Eva.",
"Llega a los 1000.",
"Ya están las tres. Se hace la media.",
"Un segundo entero. Casi todo, esperando."]}
```

Cada `await` para esta función hasta tener la respuesta. Pero para pedir la nota de Leo **no hacía falta** saber la de Ana.

### 3 · Pedirlo todo a la vez

Con `Promise.all` se piden las tres y se espera una sola vez, a que estén todas:

```{literalinclude} ../programas/16-esperar-3.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/16-esperar-3.json","vista":"reloj","titulo":"Las tres a la vez","etiqueta":"3 · Promise.all","idea":"Las mismas tres peticiones. Mira dónde empiezan ahora las barras.","rotulos":["Ana","Leo","Eva"],"salta":[1,4,5],
"notas":["Se llama a `media`.",
"Se piden **las tres**, y se espera.",
"La primera en llegar es la de Eva, aunque se pidió la última.",
"Después, la de Ana.",
"Y la de Leo, que era la más lenta.",
"Están todas. Y en su orden: `ana`, `leo` y `eva`, sin importar cuál llegó antes.",
"La mitad de tiempo. Ahora tarda lo que la **más lenta**, y no la suma."]}
```

La regla es sencilla. Si una cosa necesita la anterior, `await` y `await`. Si no se necesitan, `Promise.all`.

### 4 · Cuando algo falla

Una promesa puede no cumplirse. Entonces `await` lanza un error, y se recoge con `try` y `catch`.

:::{tip} Predice
Leo falla a los 100 ms. ¿Cuándo nos enteramos? ¿Y qué pasa con las otras dos?
:::

```{literalinclude} ../programas/16-esperar-4.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/16-esperar-4.json","vista":"reloj","titulo":"Uno no contesta","etiqueta":"4 · Fallar","idea":"`Promise.all` es «todas o ninguna».","rotulos":["Ana","Leo, que falla","Eva"],"salta":[2,3,8],
"notas":["Se llama a `notas`.",
"Se piden las tres.",
"A los 100 ms, Leo falla.",
"Y se salta directamente al `catch`. No espera a las demás.",
"Pero mira: la de Eva **sigue llegando**. Nadie la ha cancelado.",
"Y la de Ana. Ya no la quiere nadie.",
"`Promise.all` deja de esperar, pero no deshace lo que se había pedido."]}
```

Si prefieres quedarte con las que lleguen, aunque alguna falle, está `Promise.allSettled`. Espera a todas y te dice cómo ha ido cada una. Su respuesta es una unión con etiqueta, de las del capítulo 7:

```typescript
const r = await Promise.allSettled([pide("Ana", 300), pide("Leo", 100)]);
for (const x of r) {
  if (x.status === "fulfilled") {
    console.log(x.value);
  } else {
    console.log("Falló");
  }
}
```

### 5 · En una web de verdad

Con `fetch` se junta todo lo de esta parte. Esperar, mirar si ha ido bien y pasar el control de la frontera:

```typescript
async function pidePedido(url: string): Promise<Pedido> {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error("El servidor ha contestado " + respuesta.status);
  }
  const dato: unknown = await respuesta.json();
  if (!esPedido(dato)) {
    throw new Error("Eso no es un pedido");
  }
  return dato;
}
```

`respuesta.ok` hay que mirarlo a mano. Si la página no existe, `fetch` **no falla**: trae la respuesta, y dentro pone 404.

::::{div}
:class: afondo
### 6 · El await que falta

Aquí el compilador no dice nada:

```{literalinclude} ../programas/16-esperar-5.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/16-esperar-5.json","vista":"reloj","titulo":"Cantar victoria antes de tiempo","etiqueta":"6 · A fondo","idea":"En la línea 13 se llama a `guarda()`, pero nadie espera.","rotulos":["Guardando"],"salta":[2,3],
"notas":["Alguien pulsa el botón.",
"Se llama a `guarda`. Sin `await`.",
"Dentro sí se espera: 300 ms.",
"Pero `boton` ha seguido a lo suyo, y ya dice que está todo guardado. **No es verdad.**",
"A los 300 ms acaba.",
"Ahora sí.",
"Si alguien cierra la página entre medias, ha perdido su trabajo creyendo que estaba a salvo."]}
```

En el apartado 1 avisaba porque sumábamos. Aquí nadie usa lo que devuelve `guarda()`, y una promesa que se tira no es un error de tipos.

Y hay otra consecuencia: si `guarda` falla, su error no llega a ningún `catch` tuyo. En Node, eso **cierra el programa**.

Para esto hay herramientas que leen tu código buscando despistes. En ESLint, la regla se llama `no-floating-promises`. Actívala: caza justo este.
::::

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Lo que te deben | `Promise<number>` | Una corrutina | Un `Future` |
| Esperar | `await pide("Ana")` | `await pide("Ana")` | `pide("Ana").await` |
| Todas a la vez | `Promise.all([…])` | `asyncio.gather(…)` | `join!(…)` |
| ¿Empieza sola? | Sí, al llamarla | No, hasta que la esperas | No, hasta que la esperas |
:::

## Conexiones

- Es organizar una cocina. Si el horno tarda cuarenta minutos, no te sientas a mirarlo: mientras, haces la ensalada. El tiempo total lo marca la cadena más larga de cosas que dependen unas de otras.
- En los visualizadores, el **orden** es el que siguió Node. Solo el reloj es de mentira, para que los números salgan redondos en cualquier ordenador.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"go","ruta":"/capitulos/goroutines","texto":"Otra manera de hacer varias cosas a la vez."},
{"libro":"mojo","ruta":"/capitulos/hilos","texto":"Aquí se espera. Allí se trabaja a la vez, con varios núcleos."}
]}
```

## La grieta

Mientras esperábamos, el programa ha hecho otras cosas. Pero JavaScript tiene **una sola** persona trabajando: no puede hacer dos cosas a la vez.

Entonces, cuando llega la respuesta de Ana, ¿quién la atiende? ¿Y si esa persona está ocupada?

## Ejercicios

1. **¿Cuánto tarda?** `await a(200); await b(300);`, y `await Promise.all([a(200), b(300)]);`.

2. **¿Se pueden juntar?** Primero se pide el alumno. Con su número de clase se pide el horario. Y aparte, el menú del comedor. ¿Qué pedirías a la vez?

3. **¿Qué tipo es?** `pide("Ana", 300)`, `await pide("Ana", 300)` y `Promise.all([pide("Ana", 300), pide("Leo", 500)])`.

4. **La que falta.** El compilador señala `hay`, en la última línea de `avisa`. ¿Qué ha visto? Si lo ejecutaras igualmente, ¿qué escribiría el domingo?

   ```typescript
   async function hayClase(dia: string): Promise<boolean> {
     return dia !== "domingo";
   }
   async function avisa(): Promise<void> {
     const hay = hayClase("domingo");
     console.log(hay ? "Hay clase" : "No hay clase");
   }
   ```

::::{div}
:class: afondo
5. **Con prisa.** Existe `Promise.race`, que se queda con la primera que acabe. Úsala para escribir `conTope(promesa, ms)`, que falla si tarda más de `ms`.
::::

## Solucionario

1. 500 ms y 300 ms. La suma, y la más lenta.
2. El alumno y el menú, a la vez. El horario tiene que ir después del alumno, porque necesita su clase.
3. `Promise<number>`, `number` y `Promise<[number, number]>`.
4. Falta el `await`. `hay` es una promesa, y una promesa, en un `? :`, siempre cuenta como «sí». Escribiría «Hay clase», también el domingo. El compilador lo ve: `This condition will always return true since this 'Promise<boolean>' is always defined.` Se arregla con `const hay = await hayClase("domingo")`.

::::{div}
:class: afondo
5. Compiten la promesa y un reloj que siempre falla:

   ```typescript
   function conTope<T>(promesa: Promise<T>, ms: number): Promise<T> {
     const tope = new Promise<never>((_, mal) => {
       setTimeout(() => mal(new Error("Ha tardado demasiado")), ms);
     });
     return Promise.race([promesa, tope]);
   }
   ```

   Fíjate en `Promise<never>`: una promesa que nunca dará nada bueno. Al unirse con `T`, desaparece.
::::
