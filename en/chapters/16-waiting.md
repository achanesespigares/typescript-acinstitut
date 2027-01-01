---
title: "Waiting: promises and async"
subtitle: What do I do while there's no answer?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

You order a hamburger and they give you a little pager that will buzz when it's ready. It isn't a hamburger. But with it you can look for a table, chat, check your phone.

Anyone who doesn't get it tries to bite the pager.

## The question

Requesting something from a server takes time. What does a function give you back when it **doesn't have** what you asked for **yet**?

## The idea

| At the burger place | In TypeScript |
|---|---|
| The pager | `Promise<number>` |
| What you'll be given | `number` |
| Waiting for it to buzz | `await` |
| “We're out of burgers” | The promise **fails** |
| Someone who knows how to wait | An `async` function |

`Promise` is a type with a blank, like the ones in chapter 10. `Promise<number>` is read “I owe you a number”.

## Building it

### 1 · Biting the pager

`request` pretends to ask a server: it answers with the grade, but it takes a while. Inside it uses `setTimeout`, which means “let me know in this many milliseconds”.

You don't need to understand `new Promise` right now. Look at the sign: it returns `Promise<number>`.

```{literalinclude} ../programs/16-waiting-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/16-waiting-1.json","titulo":"This isn't a grade","etiqueta":"1 · Without waiting","idea":"First, the compiler. Then, what has been avoided.","variables":["grade"],"conError":true,"todo":true,
"notas":{"1":"The grades “the server” has.","3":"It promises a number… later.","4":"The promise is made in here.","5":"And the timer is set.","9":"Ana's grade is requested.","10":"`grade` is a `Promise<number>`. A pager, not a grade."},
"traduce":"You can't add 1 to a promise. You haven't waited for it.",
"corre":{"1":"The grades.","3":"The function is defined.","9":"Ana's is requested.","4":"The promise is made.","5":"Let me know in 300 ms.","10":"The 300 ms haven't gone by yet. There's a pending promise: `pending`.","0":"It has added 1 to a pager. In JavaScript, you see this mistake on many web pages."}}
```

It's one of the mistakes you'll be most grateful to the compiler for catching.

### 2 · Waiting

`await` waits for the promise to be fulfilled and gives you what's inside. You can only use it in an `async` function, or on its own in a module (you'll see them in chapter 18).

We're going to request three grades. They take 300, 500 and 200 milliseconds.

:::{tip} Predict
How long will it take in total?
:::

```{literalinclude} ../programs/16-waiting-2.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/16-waiting-2.json","vista":"reloj","titulo":"One after another","etiqueta":"2 · await","idea":"Each bar is a request. Compare when each one starts.","rotulos":["Ana","Leo","Eva"],"salta":[1,4,5],
"notas":["`average` is called.",
"Ana's is requested, and it waits. Leo's and Eva's haven't even been requested.",
"At 300 ms Ana's arrives.",
"Now Leo's is requested. And it waits again.",
"It arrives at 800.",
"And finally, Eva's.",
"It arrives at 1000.",
"All three are here. The average is worked out.",
"A whole second. Almost all of it, waiting."]}
```

Each `await` stops this function until it has the answer. But to request Leo's grade you **didn't need** to know Ana's.

### 3 · Requesting everything at once

With `Promise.all` you request all three and wait just once, for all of them to be there:

```{literalinclude} ../programs/16-waiting-3.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/16-waiting-3.json","vista":"reloj","titulo":"All three at once","etiqueta":"3 · Promise.all","idea":"The same three requests. Look at where the bars start now.","rotulos":["Ana","Leo","Eva"],"salta":[1,4,5],
"notas":["`average` is called.",
"**All three** are requested, and it waits.",
"The first to arrive is Eva's, even though it was requested last.",
"Then, Ana's.",
"And Leo's, which was the slowest.",
"They're all here. And in their order: `ana`, `leo` and `eva`, no matter which arrived first.",
"Half the time. Now it takes as long as the **slowest** one, and not the sum."]}
```

The rule is simple. If one thing needs the previous one, `await` and `await`. If they don't need each other, `Promise.all`.

### 4 · When something fails

A promise may not be fulfilled. Then `await` throws an error, and you catch it with `try` and `catch`.

:::{tip} Predict
Leo fails at 100 ms. When do we find out? And what happens to the other two?
:::

```{literalinclude} ../programs/16-waiting-4.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/16-waiting-4.json","vista":"reloj","titulo":"One doesn't answer","etiqueta":"4 · Failing","idea":"`Promise.all` is “all or nothing”.","rotulos":["Ana","Leo, who fails","Eva"],"salta":[2,3,8],
"notas":["`grades` is called.",
"All three are requested.",
"At 100 ms, Leo fails.",
"And it jumps straight to the `catch`. It doesn't wait for the others.",
"But look: Eva's **still arrives**. Nobody has canceled it.",
"And so does Ana's. Nobody wants it anymore.",
"`Promise.all` stops waiting, but it doesn't undo what had been requested."]}
```

If you'd rather keep the ones that do arrive, even if some fail, there's `Promise.allSettled`. It waits for all of them and tells you how each one went. Its answer is a tagged union, like the ones in chapter 7:

```typescript
const r = await Promise.allSettled([request("Ana", 300), request("Leo", 100)]);
for (const x of r) {
  if (x.status === "fulfilled") {
    console.log(x.value);
  } else {
    console.log("It failed");
  }
}
```

### 5 · On a real website

With `fetch` everything in this part comes together. Waiting, checking whether it went well and getting the data through the check at the boundary:

```typescript
async function requestOrder(url: string): Promise<Order> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("The server answered " + response.status);
  }
  const data: unknown = await response.json();
  if (!isOrder(data)) {
    throw new Error("That is not an order");
  }
  return data;
}
```

You have to check `response.ok` by hand. If the page doesn't exist, `fetch` **doesn't fail**: it brings back the response, and inside it says 404.

::::{div}
:class: afondo
### 6 · The missing await

Here the compiler says nothing:

```{literalinclude} ../programs/16-waiting-5.ts
:language: typescript
```

```{anywidget} ../widgets/turnos.mjs
{"archivo":"datos/turnos/16-waiting-5.json","vista":"reloj","titulo":"Celebrating too soon","etiqueta":"6 · In depth","idea":"On line 13 `save()` is called, but nobody waits.","rotulos":["Saving"],"salta":[2,3],
"notas":["Someone clicks the button.",
"`save` is called. Without `await`.",
"Inside, it does wait: 300 ms.",
"But `button` has gone about its business, and it already says that everything is saved. **It isn't true.**",
"At 300 ms it finishes.",
"Now it's true.",
"If someone closes the page in between, they've lost their work believing it was safe."]}
```

In section 1 it warned us because we were adding. Here nobody uses what `save()` returns, and a promise that gets thrown away isn't a type error.

And there's another consequence: if `save` fails, its error doesn't reach any `catch` of yours. In Node, that **shuts down the program**.

There are tools for this that read your code looking for slips. In ESLint, the rule is called `no-floating-promises`. Turn it on: it catches exactly this one.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| What you're owed | `Promise<number>` | A coroutine | A `Future` |
| Waiting | `await request("Ana")` | `await request("Ana")` | `request("Ana").await` |
| All at once | `Promise.all([…])` | `asyncio.gather(…)` | `join!(…)` |
| Does it start by itself? | Yes, when you call it | No, not until you await it | No, not until you await it |
:::

## Connections

- It's like organizing a kitchen. If the oven takes forty minutes, you don't sit and watch it: in the meantime, you make the salad. The total time is set by the longest chain of things that depend on each other.
- In the viewers, the **order** is the one Node followed. Only the clock is make-believe, so that the numbers come out round on any computer.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"go","ruta":"/en/chapters/goroutines","texto":"Another way of doing several things at once."},
{"libro":"mojo","ruta":"/en/chapters/threads","texto":"Here you wait. There you work at the same time, on several cores."}
]}
```

## What is still missing

While we were waiting, the program did other things. But JavaScript has **just one** person working: it can't do two things at once.

So when Ana's answer arrives, who deals with it? And what if that person is busy?

## Exercises

1. **How long does it take?** `await a(200); await b(300);`, and `await Promise.all([a(200), b(300)]);`.

2. **Can they go together?** First the student is requested. With their class number, the schedule is requested. And separately, the cafeteria menu. What would you request at the same time?

3. **What type is it?** `request("Ana", 300)`, `await request("Ana", 300)` and `Promise.all([request("Ana", 300), request("Leo", 500)])`.

4. **The missing one.** The compiler points at `open`, on the last line of `notify`. What has it seen? If you ran it anyway, what would it print on Sunday?

   ```typescript
   async function isSchoolDay(day: string): Promise<boolean> {
     return day !== "Sunday";
   }
   async function notify(): Promise<void> {
     const open = isSchoolDay("Sunday");
     console.log(open ? "There is class" : "No class");
   }
   ```

::::{div}
:class: afondo
5. **In a hurry.** There's `Promise.race`, which keeps the first one to finish. Use it to write `withLimit(promise, ms)`, which fails if it takes longer than `ms`.
::::

## Answers

1. 500 ms and 300 ms. The sum, and the slowest one.
2. The student and the menu, at the same time. The schedule has to come after the student, because it needs their class.
3. `Promise<number>`, `number` and `Promise<[number, number]>`.
4. The `await` is missing. `open` is a promise, and a promise, in a `? :`, always counts as “yes”. It would print “There is class”, on Sundays too. The compiler sees it: `This condition will always return true since this 'Promise<boolean>' is always defined.` You fix it with `const open = await isSchoolDay("Sunday")`.

::::{div}
:class: afondo
5. The promise races against a clock that always fails:

   ```typescript
   function withLimit<T>(promise: Promise<T>, ms: number): Promise<T> {
     const limit = new Promise<never>((_, fail) => {
       setTimeout(() => fail(new Error("It took too long")), ms);
     });
     return Promise.race([promise, limit]);
   }
   ```

   Look at `Promise<never>`: a promise that will never give anything good. In a union with `T`, it disappears.
::::
