---
title: "The event loop"
subtitle: Whose turn is it now?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} In depth
You can leave this chapter for a second reading. Come back to it the day something runs in an order you don't understand.
:::

## Starting point

A pharmacy with **one** pharmacist. She serves whoever is in front of her until she's done, and doesn't leave anyone half served.

People who come in take a number and wait. And if the person being served thinks of something else (“oh, and some bandages!”), that goes before the next number.

## The question

JavaScript has just one person working. And yet a web page deals with clicks, timers and answers from servers.

In what order?

## The idea

| In the pharmacy | In JavaScript |
|---|---|
| The pharmacist | The thread: it does one thing at a time |
| The person being served | The code that's running now |
| The people waiting with a number | The **task** queue: `setTimeout`, clicks… |
| “Oh, and some bandages” | The **microtasks**: whatever follows an `await` or a `then` |
| “Next!” | The **event loop** |

The whole rule fits in one sentence: **finish what you're doing, empty the microtask queue and call the next task.** And start over.

## Building it

### 1 · Zero isn't now

`setTimeout(…, 0)` means “in zero milliseconds”.

:::{tip} Predict
Three messages. In what order? Turn on “Prediction” and say it yourself.
:::

```{literalinclude} ../programs/17-event-loop-1.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/17-event-loop-1.json","vista":"colas","titulo":"Take a number","etiqueta":"1 · setTimeout","idea":"Look at who's in the queue while the program keeps going.","rotulos":["The setTimeout callback"],
"notas":["The program starts.",
"The callback takes a number and joins the queue. Even if it's zero milliseconds, **it doesn't run here**.",
"The program keeps going. It's being served, and nobody interrupts it.",
"It has finished. Now it's time: “next!”.",
"There's nobody left."]}
```

Zero milliseconds means “as soon as you can”, and not “right now”.

### 2 · The bandages go first

Now there's a bit of everything: a task, a microtask and a promise that's already fulfilled.

```{literalinclude} ../programs/17-event-loop-2.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/17-event-loop-2.json","vista":"colas","titulo":"Two queues","etiqueta":"2 · Microtasks","idea":"The task joined the queue first. Will it be the first one out?","rotulos":["Task","Microtask","Promise"],
"notas":["A task takes a number.",
"A microtask goes to the other queue.",
"And so does a `then` on a fulfilled promise: it's a microtask.",
"First of all, finish what you're doing.",
"Before calling the next number, the microtask queue is emptied. In order of arrival.",
"The other one.",
"Now it's the task's turn. It got in line first, and it comes out **last**.",
"Nobody else."]}
```

The microtask queue is emptied **completely**. If one adds another, that one also goes before the next task.

### 3 · What an await really does

`await` splits the function in two. What comes before runs right away. What comes after waits, and comes back as a microtask.

:::{tip} Predict
The promise `nothing` is already fulfilled: there's nothing to wait for. Does putting in the `await` change anything?
:::

```{literalinclude} ../programs/17-event-loop-3.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/17-event-loop-3.json","vista":"colas","titulo":"One function in two pieces","etiqueta":"3 · await","idea":"The `async` function starts like any other.","rotulos":["The rest of cook()"],
"notas":["A promise that's already fulfilled.",
"`cook` is called. It goes in right away, without waiting.",
"The first piece.",
"`await`: the function **steps aside**. What it still has to do goes to the microtask queue, even though there was nothing to wait for.",
"The program picks up where it was.",
"It has finished. `cook` is resumed, right where it left off.",
"Water, table and pasta."]}
```

That's why `await` doesn't block the page: while one function waits, the others get their turn.

### 4 · The pharmacist who won't let go

`count(500)` goes around and around for half a second, without stopping. Someone clicks a button at 100 ms.

:::{tip} Predict
When does the button get its turn?
:::

```{literalinclude} ../programs/17-event-loop-4.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/17-event-loop-4.json","vista":"reloj","titulo":"A frozen page","etiqueta":"4 · Blocking","idea":"In black, the time when the program is busy.","rotulos":["The button"],"programa":true,
"notas":["The button will be clicked at 100 ms. We're trying it out with a `setTimeout`.",
"`count` is called.",
"Until when? Until 500 ms.",
"And it starts going around. There's no `await`: it **doesn't let go** of its turn.",
"It finished at 500. The button was clicked at 100, and it's been waiting for 400 ms.",
"At last, it gets its turn.",
"On a web page, during that half second you can't click, or type, or scroll."]}
```

Here `await` doesn't help. It's for waiting for **others**. If you're the one taking a long time, doing calculations, you need something else:

- **Split the work** into pieces and let go of your turn between one and the next.
- **Give it to someone else**: a *worker*, which is a second thread. Both the browser and Node have them.
- **Do fewer calculations.** That's usually the best one.

### 5 · An order not worth memorizing

Don't learn riddles with six `then`s by heart. They turn up in interviews and hardly ever in a healthy program.

If the order matters, **write it down**: put in an `await`. If your program only works because a microtask goes before a task, the next person to touch it will break it.

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python (`asyncio`) | Go |
|---|---|---|---|
| How many are working? | One | One | Several |
| Who hands out the turns? | The event loop | The event loop | The scheduler |
| Can you interrupt someone who won't let go? | No | No | Yes |
| Advantage | Nobody changes your data halfway through a function | The same | It uses all the cores |
:::

## Connections

- A queue is a list where the first one in is the first one out. Here there are two, with priority.
- In chapter 6, `haveSnack()` changed your box without the compiler seeing it. It happens with `await` too: between the two pieces of a function, **others may have touched your data**. After waiting, look again.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"go","ruta":"/en/chapters/scheduler","texto":"Go's scheduler, which does spread the work across several cores."},
{"libro":"go","ruta":"/en/chapters/races","texto":"What can go wrong when several are working at once."},
{"libro":"c","ruta":"/en/chapters/linked-lists","texto":"A queue on the inside, with pointers."}
]}
```

## What is still missing

Now we know what TypeScript does before running and what happens afterwards.

But all our programs fit on one screen. A real project has a hundred files, a page that someone uses and another person working with you.

## Exercises

1. **In what order?**

   ```typescript
   console.log("A");
   setTimeout(() => console.log("B"), 0);
   Promise.resolve().then(() => console.log("C"));
   console.log("D");
   ```

2. **Two timers.** One at 10 ms and another at 0 ms, set in that order. Which one comes out first? What if both are at 0?

3. **Does it freeze the page?** Say which ones do: waiting three seconds for a server with `await`; sorting an enormous list; a `while (true) {}`; a ten-second `setTimeout`.

4. **Splitting the work.** `count(500)` blocks. Write an `async` function that does the same in five pieces of 100, and lets go of its turn between one and the next. Why won't it work to use `await Promise.resolve()` to let go?

## Answers

1. A, D, C, B. First the program, then the microtask, and finally the task.
2. The one at 0 comes out first, even though it was set later: what counts is when it's due. If both are at 0, in order of arrival.
3. The second and the third. In the other two you're **waiting**, and the turn is free. And the third one never ends.
4. With a promise that's fulfilled in a `setTimeout`:

   ```typescript
   function letGo(): Promise<void> {
     return new Promise((done) => setTimeout(() => done(), 0));
   }

   async function countInPieces(): Promise<void> {
     for (let i = 0; i < 5; i++) {
       count(100);
       await letGo();
     }
   }
   ```

   `await Promise.resolve()` comes back as a **microtask**, and microtasks go before tasks. The button would still be waiting.
