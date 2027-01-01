---
title: "This collection's viewer"
subtitle: What if I want people to see inside?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

When we were kids we used to draw a little stick figure in the corner of every page of a notebook. One on each page, slightly different. When you flipped through them fast, it ran.

The notebook knows nothing about running. All it has is **pages in order**.

## The question

In this book you've pressed “Step ▶” many times. What's behind that button? Is the book running the program?

## The idea

No. The program **has already run**, and someone took a snapshot at every line. The viewer just turns the pages.

| The notebook | The viewer |
|---|---|
| Drawing each page | **Recording**: running the program and writing down every step |
| The pages in order | A file with the list of steps |
| Which page you're on | The state: a number, `k` |
| Turning a page | `k += 1`, and draw |

That's why it tells the truth: it doesn't imitate the program, it shows what happened.

## Building it

### 1 · The program

We're going to show the inside of one of the oldest programs there is. It's more than two thousand years old, it's Euclid's and it works out the greatest common divisor:

```{literalinclude} ../programs/23-viewer/gcd.ts
:language: typescript
```

:::{tip} Predict
How many passes does the `while` make? And what does it print?
:::

### 2 · What a recording is

Once again, types first. It's just two lines:

```{literalinclude} ../programs/23-viewer/types.ts
:language: typescript
```

At each step, which line has just run and what the value of each thing is. Nothing else.

### 3 · Recording

The same program, with a helper, `look`, after each line:

```{literalinclude} ../programs/23-viewer/record.ts
:language: typescript
```

When you run `node record.ts`, it writes `recording.json`. It starts like this:

```text
{"code":["let a = 48;","let b = 18;", … ],
 "steps":[{"line":1,"values":{"a":"48"}},
          {"line":2,"values":{"a":"48","b":"18"}}, … ]}
```

Why store **text**, with `JSON.stringify`, and not the value? Try recording a list that keeps growing:

```typescript
const grades: number[] = [];
const same: number[][] = [];
const snapshots: string[] = [];
for (const n of [7, 9]) {
  grades.push(n);
  same.push(grades);
  snapshots.push(JSON.stringify(grades));
}
console.log(same);
console.log(snapshots);
```

```text
[ [ 7, 9 ], [ 7, 9 ] ]
[ '[7]', '[7,9]' ]
```

The first recording is **wrong**: every step shows the end. We stored **the same** list twice, and it kept growing. It's what we saw in chapter 3: two names for the same card. A piece of text is a snapshot, and it no longer changes.

### 4 · Turning the pages

And this is the viewer. All of it:

```{literalinclude} ../programs/23-viewer/viewer.mts
:language: typescript
```

Everything you've learned is here, and in its place:

| Where | What | Chapter |
|---|---|---|
| `get(name): unknown` | We don't know what's coming in | 9 |
| `readRecording` and `isStep` | The boundary, with its guards | 15 |
| `find<T>` | A blank that gets filled in with the class | 10 and 19 |
| `let k = 0` | The state. It's **a number** | 19 |
| `if (step === undefined)` | `steps[k]` may not be there | 8 |
| `import type` | It's erased, and a single file is left | 14 and 18 |

There is an `innerHTML` here. What goes in is `PIECES`, some text that we wrote ourselves and that never changes. What comes in the recording goes in with `textContent`.

### 5 · Inside the book

This book is made with MyST. A viewer is a JavaScript file that exports `render`. The book calls it with two things: `el`, the spot on the page where it goes, and `model`, where the data is. That agreement is called **anywidget**, and it also works in Jupyter notebooks.

Ours ends in `.mts` so that `tsc` writes an `.mjs`, which is what the book asks for. It's translated just like the quiz, with `"files": ["viewer.mts"]`, and it goes in the chapter like this:

````text
```{anywidget} ./web/viewer.mjs
{"recording": { … here, what's in recording.json … }}
```
````

And this is what comes out. It's ugly. And it works:

```{anywidget} ../widgets/mini.mjs
{"recording":{"code":["let a = 48;","let b = 18;","while (b !== 0) {","  const remainder = a % b;","  a = b;","  b = remainder;","}","console.log(a);"],"steps":[{"line":1,"values":{"a":"48"}},{"line":2,"values":{"a":"48","b":"18"}},{"line":3,"values":{"a":"48","b":"18"}},{"line":4,"values":{"a":"48","b":"18","remainder":"12"}},{"line":5,"values":{"a":"18","b":"18","remainder":"12"}},{"line":6,"values":{"a":"18","b":"12","remainder":"12"}},{"line":3,"values":{"a":"18","b":"12"}},{"line":4,"values":{"a":"18","b":"12","remainder":"6"}},{"line":5,"values":{"a":"12","b":"12","remainder":"6"}},{"line":6,"values":{"a":"12","b":"6","remainder":"6"}},{"line":3,"values":{"a":"12","b":"6"}},{"line":4,"values":{"a":"12","b":"6","remainder":"0"}},{"line":5,"values":{"a":"6","b":"6","remainder":"0"}},{"line":6,"values":{"a":"6","b":"0","remainder":"0"}},{"line":3,"values":{"a":"6","b":"0"}},{"line":8,"values":{"a":"6","b":"0"}}]}}
```

Three passes, and a 6.

### 6 · Watching the watcher

There's one thing left. We've shown the inside of Euclid's program with a viewer. But **the viewer is a program too**.

Here's ours, live. Press its “Step ▶” and watch, in slow motion, what it does inside.

```{anywidget} ../widgets/pagina.mjs
{"archivo":"datos/paginas/23-viewer-viewer.mjs","titulo":"A viewer, inside another one","etiqueta":"6 · On the inside","idea":"There are two “Step ▶” buttons. The one on the page belongs to the viewer we've built. The one at the top, in color, belongs to the one that's watching it.","toca":"Press the **“Step ▶” on the page**, the small one.",
"notas":{"33": "Someone pressed ◀. The state goes down by one.", "34": "And now, draw.", "37": "Someone pressed it. The state **is a number**, and it goes up by one.", "38": "`k` has already changed. The page hasn't yet.", "22": "`draw` looks for page number `k`.", "23": "Is there a page? The compiler forced us to ask.", "24": "A small function: it says whether a line gets the arrow.", "25": "The whole code, with the arrow in its place.", "26": "The data on this page, in pairs: the name and its value.", "27": "They're written, one after another.", "28": "Is it the first one? Then ◀ is turned off.", "29": "Is it the last one? Then the other one is turned off. That's why `k` never runs off the end."},"fin":"One complete round: event, state, draw. Go back to the page and try ◀."}
```

A program that shows the inside of a program that shows the inside of a program.

::::{div}
:class: afondo
### 7 · What the real ones add

The viewers in this book do exactly this. The difference is in the details:

| Ours | The book's |
|---|---|
| You write `look(…)` by hand | A tool reads the program and puts it on every line by itself |
| It only records what happens | It also asks **the compiler** what type each thing has |
| Buttons | Keyboard, full screen and “Prediction” as well |
| The recording, in the chapter | In a separate file, which is downloaded when it's needed |
| You trust it to be up to date | One command records everything again and points out anything that has changed |

The last row is the one that matters most. A book that explains a language gets old without anyone noticing. With that command, someone does.

The code is in [the repository](https://github.com/achanesespigares/typescript-acinstitut): the recorders, in `herramientas` (“tools” in Spanish), and the viewers, in `widgets`.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | R |
|---|---|---|---|
| Recording without touching the program | Adding `look` with a tool | `sys.settrace` lets you know at every line | Going through the expressions and evaluating them one by one |
| Stopping to look | `debugger` and the browser | `breakpoint()` | `browser()` |
:::

## Connections

- Euclid's program works because $\operatorname{gcd}(a, b) = \operatorname{gcd}(b, a \bmod b)$. Go back to the viewer and look at `a` and `b` each time the arrow gets back to the `while`: they've changed, and their greatest common divisor is always 6. What doesn't change is called an **invariant**.
- It always ends, because `b` goes down on every pass and can't go below 0.
- The movie of a program, state by state, has a name: its **trace**.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"Looking inside a program that fails."},
{"libro":"haskell","ruta":"/en/chapters/quickcheck","texto":"Checking an invariant with hundreds of values."}
]}
```

## Exercises

1. **Your movie.** Record another program: the sum of the numbers from 1 to 5. How many steps come out?

2. **Back to the start.** Add a button that goes back to the first step. Which three things do you have to touch?

3. **What if the recording is empty?** With `"steps": []`, what do you see? Where would you fix it?

4. **With the keyboard.** Make the ◀ and ▶ arrow keys turn the pages, without running off either end.

::::{div}
:class: afondo
5. **What changes.** Mark with a `*` the values that weren't the same in the previous step.

6. **The invariant.** Use the recording to check that the greatest common divisor of `a` and `b` is the same in all the steps with `line` 3.
::::

## Answers

1. With this program:

   ```typescript
   let total = 0;
   for (let n = 1; n <= 5; n++) {
     total += n;
   }
   console.log(total);
   ```

   If you look after each line and also the last time the `for` is checked: 1 + 2 · 5 + 1 + 1 = 13.

2. The button in `PIECES`, finding it and saying what it does. You don't touch `draw`:

   ```typescript
   const start = find(el, ".start", HTMLButtonElement);
   start.addEventListener("click", () => {
     k = 0;
     draw();
   });
   ```

3. The buttons and an empty space. `draw` leaves through the `return`, and nobody says anything. In the boundary, which is what decides what counts as a recording: `if (steps.length === 0) throw new Error("There are no steps");`.

4. You reuse the buttons. A button that's turned off ignores `click()`, so the edges are already taken care of:

   ```typescript
   el.tabIndex = 0;
   el.addEventListener("click", () => el.focus());
   el.addEventListener("keydown", (e) => {
     if (e.key === "ArrowRight") next.click();
     if (e.key === "ArrowLeft") back.click();
   });
   ```

   We learned the first two lines by trying it out. When you get to the end, “Step ▶” turns off **and keeps the keyboard focus**: the ◀ key stopped working. That's why, after each click, the focus goes to the whole box.

::::{div}
:class: afondo
5. Inside `draw`, with the previous step at hand:

   ```typescript
   const before = steps[k - 1]?.values ?? {};
   values.textContent = pairs
     .map(([n, v]) => n + " = " + v + (before[n] === v ? "" : " *"))
     .join(" · ");
   ```

6. It's a test, and the data is the recording:

   ```typescript
   const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
   const found = recording.steps
     .filter((s) => s.line === 3)
     .map((s) => gcd(Number(s.values["a"]), Number(s.values["b"])));
   console.log(found);
   ```

   ```text
   [ 6, 6, 6, 6 ]
   ```
::::

## And now

You started with a baguette and a misspelled `prce`. You've ended up writing the viewer that showed it to you.

To keep going:

- **Make something of your own.** A quiz for your class, a scoreboard, a calendar. Keep it small, and get someone to use it.
- **The official handbook**, at [typescriptlang.org](https://www.typescriptlang.org/docs/). Now it makes sense.
- **Another language.** In [the comparison](https://mirar-y-ver.antonychanes.com) (in Spanish) you can see how they're alike and choose based on what you want to make.

The compiler looks at your program before anyone else does. Now, when it tells you something, you'll know what it's seeing.
