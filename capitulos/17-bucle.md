---
title: "El bucle de eventos"
subtitle: ¿Quién va ahora?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} A fondo
Este capítulo se puede dejar para la segunda lectura. Vuelve a él el día que algo se ejecute en un orden que no entiendas.
:::

## Punto de partida

Una farmacia con **una** farmacéutica. Atiende a quien tiene delante hasta que acaba, y no lo deja a medias.

Quien llega coge número y espera. Y si a quien están atendiendo se le ocurre algo más («¡ah, y unas tiritas!»), eso va antes que el siguiente número.

## La pregunta

JavaScript tiene una sola persona trabajando. Y, sin embargo, una página web atiende clics, temporizadores y respuestas de servidores.

¿En qué orden?

## La idea

| En la farmacia | En JavaScript |
|---|---|
| La farmacéutica | El hilo: hace una cosa cada vez |
| A quien está atendiendo | El código que se ejecuta ahora |
| Los que esperan con número | La cola de **tareas**: `setTimeout`, clics… |
| «Ah, y unas tiritas» | Las **microtareas**: lo que sigue a un `await` o a un `then` |
| «¡Siguiente!» | El **bucle de eventos** |

La regla entera cabe en una frase: **acaba lo que tienes entre manos, vacía las microtareas y llama a la siguiente tarea.** Y vuelta a empezar.

## Construcción

### 1 · Cero no es ahora

`setTimeout(…, 0)` quiere decir «dentro de cero milésimas».

:::{tip} Predice
Tres mensajes. ¿En qué orden? Activa «Predicción» y dilo tú.
:::

```{literalinclude} ../programas/17-bucle-1.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/17-bucle-1.json","vista":"colas","titulo":"Coge número","etiqueta":"1 · setTimeout","idea":"Mira quién está en la cola mientras el programa sigue.","rotulos":["El aviso de setTimeout"],
"notas":["El programa empieza.",
"El aviso coge número y se pone a la cola. Aunque sean cero milésimas, **no se ejecuta aquí**.",
"El programa sigue. Está siendo atendido, y nadie lo interrumpe.",
"Ha acabado. Ahora sí: «¡siguiente!».",
"No queda nadie."]}
```

Cero milésimas quiere decir «en cuanto puedas», y no «ya».

### 2 · Las tiritas van antes

Ahora hay de todo: una tarea, una microtarea y una promesa que ya está cumplida.

```{literalinclude} ../programas/17-bucle-2.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/17-bucle-2.json","vista":"colas","titulo":"Dos colas","etiqueta":"2 · Microtareas","idea":"La tarea se ha puesto la primera a la cola. ¿Será la primera en salir?","rotulos":["Tarea","Microtarea","Promesa"],
"notas":["Una tarea coge número.",
"Una microtarea va a la otra cola.",
"Y un `then` de una promesa cumplida, también: es una microtarea.",
"Lo primero de todo, acabar lo que hay entre manos.",
"Antes de llamar al siguiente número, se vacían las microtareas. Por orden de llegada.",
"La otra.",
"Ahora sí: la tarea. Se puso la primera, y sale la **última**.",
"Nadie más."]}
```

Las microtareas se vacían **enteras**. Si una pone otra, esa también va antes que la siguiente tarea.

### 3 · Lo que hace de verdad un await

`await` parte la función en dos. Lo de antes se ejecuta ya. Lo de después se queda esperando y vuelve como microtarea.

:::{tip} Predice
La promesa `nada` ya está cumplida: no hay que esperar nada. ¿Cambia algo poner el `await`?
:::

```{literalinclude} ../programas/17-bucle-3.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/17-bucle-3.json","vista":"colas","titulo":"Una función en dos trozos","etiqueta":"3 · await","idea":"La función `async` empieza como cualquier otra.","rotulos":["El resto de prepara()"],
"notas":["Una promesa que ya está cumplida.",
"Se llama a `prepara`. Entra enseguida, sin esperar.",
"El primer trozo.",
"`await`: la función **se aparta**. Lo que le falta va a la cola de microtareas, aunque no hubiera nada que esperar.",
"El programa sigue por donde iba.",
"Ha acabado. Se retoma `prepara`, justo donde se quedó.",
"Agua, mesa y pasta."]}
```

Por eso `await` no bloquea la página: mientras una función espera, se atiende a los demás.

### 4 · La farmacéutica que no suelta

`cuenta(500)` da vueltas durante medio segundo, sin parar. Alguien pulsa un botón a los 100 ms.

:::{tip} Predice
¿Cuándo se atiende el botón?
:::

```{literalinclude} ../programas/17-bucle-4.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/17-bucle-4.json","vista":"reloj","titulo":"Página congelada","etiqueta":"4 · Bloquear","idea":"En negro, el tiempo en que el programa está ocupado.","rotulos":["El botón"],"programa":true,
"notas":["El botón se pulsará a los 100 ms. Hacemos la prueba con un `setTimeout`.",
"Se llama a `cuenta`.",
"¿Hasta cuándo? Hasta los 500 ms.",
"Y empieza a dar vueltas. No hay ningún `await`: **no suelta** el turno.",
"Ha acabado a los 500. El botón se pulsó a los 100, y lleva 400 ms esperando.",
"Por fin se le atiende.",
"En una web, durante ese medio segundo no se puede pulsar, ni escribir, ni desplazarse."]}
```

Aquí `await` no ayuda. Sirve para esperar a **otros**. Si quien tarda eres tú, haciendo cuentas, hay que hacer otra cosa:

- **Partir el trabajo** en trozos y soltar el turno entre uno y otro.
- **Dárselo a otro**: un *worker*, que es un segundo hilo. En el navegador y en Node los hay.
- **Hacer menos cuentas.** Suele ser la mejor.

### 5 · Un orden para no memorizar

No te aprendas de memoria acertijos con seis `then`. Aparecen en entrevistas y casi nunca en un programa sano.

Si el orden importa, **escríbelo**: pon un `await`. Si tu programa solo funciona porque una microtarea va antes que una tarea, el siguiente que lo toque lo romperá.

:::{admonition} La misma idea en tres lenguajes
:class: seealso
| | TypeScript | Python (`asyncio`) | Go |
|---|---|---|---|
| ¿Cuántos trabajan? | Uno | Uno | Varios |
| ¿Quién reparte los turnos? | El bucle de eventos | El bucle de eventos | El planificador |
| ¿Se puede interrumpir a quien no suelta? | No | No | Sí |
| Ventaja | Nadie te cambia un dato a media función | La misma | Aprovecha todos los núcleos |
:::

## Conexiones

- Una cola es una lista donde el primero que llega es el primero que sale. Aquí hay dos, con prioridad.
- En el capítulo 6, `meriendo()` te cambiaba la caja sin que el compilador lo viera. Con `await` pasa también: entre los dos trozos de una función, **otros han podido tocar tus datos**. Después de esperar, vuelve a mirar.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"go","ruta":"/capitulos/planificador","texto":"El planificador de Go, que sí reparte entre varios núcleos."},
{"libro":"go","ruta":"/capitulos/carreras","texto":"Lo que puede salir mal cuando trabajan varios a la vez."},
{"libro":"c","ruta":"/capitulos/listas","texto":"Una cola por dentro, con punteros."}
]}
```

## La grieta

Ya sabemos qué hace TypeScript antes de ejecutar y qué pasa después.

Pero todos nuestros programas caben en una pantalla. Un proyecto de verdad tiene cien archivos, una página que alguien usa y otra persona trabajando contigo.

## Ejercicios

1. **¿En qué orden?**

   ```typescript
   console.log("A");
   setTimeout(() => console.log("B"), 0);
   Promise.resolve().then(() => console.log("C"));
   console.log("D");
   ```

2. **Dos temporizadores.** Uno a 10 ms y otro a 0 ms, puestos en ese orden. ¿Cuál sale primero? ¿Y si los dos son a 0?

3. **¿Congela la página?** Di cuáles: esperar tres segundos a un servidor con `await`; ordenar una lista enorme; un `while (true) {}`; un `setTimeout` de diez segundos.

4. **Partir el trabajo.** `cuenta(500)` bloquea. Escribe una función `async` que haga lo mismo en cinco trozos de 100, y suelte el turno entre uno y otro. ¿Por qué no sirve soltarlo con `await Promise.resolve()`?

## Solucionario

1. A, D, C, B. Primero el programa, después la microtarea, y al final la tarea.
2. Sale antes el de 0, aunque se pusiera después: manda cuándo vence. Si los dos son a 0, por orden de llegada.
3. La segunda y la tercera. En las otras dos se está **esperando**, y el turno queda libre. La tercera, además, no acaba nunca.
4. Con una promesa que se cumple en un `setTimeout`:

   ```typescript
   function suelta(): Promise<void> {
     return new Promise((listo) => setTimeout(() => listo(), 0));
   }

   async function cuentaATrozos(): Promise<void> {
     for (let i = 0; i < 5; i++) {
       cuenta(100);
       await suelta();
     }
   }
   ```

   `await Promise.resolve()` vuelve como **microtarea**, y las microtareas van antes que las tareas. El botón seguiría esperando.
