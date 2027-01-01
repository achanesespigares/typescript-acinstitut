---
title: "A page that responds"
subtitle: And who finds out that someone clicked?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

At a soccer match there's someone who counts the goals and a scoreboard that shows them.

When there's a goal, first **the count** changes. Then someone looks at the count and puts the number on the scoreboard. Nobody decides the result by looking at the scoreboard.

## The question

A page has buttons, boxes and text. How does the program find out that someone has clicked? And who's in charge, what you see or what you know?

## The idea

| At the match | On the page |
|---|---|
| The count of goals | The **state**: a variable |
| The scoreboard | What you see |
| “Goal!” | An **event**: someone clicked a button |
| Putting up the number | A function, `draw()` |

And always in this order: **event → state → draw**.

## Building it

### 1 · Is the box there?

The page is written in HTML. The program looks for its pieces with `document.querySelector`: `"#grade"` means “the one named `grade`”.

:::{tip} Predict
We look for a box and put some text in it. What could the compiler complain about?
:::

```{literalinclude} ../programs/19-page-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/19-page-1.json","titulo":"Two things it doesn't know","etiqueta":"1 · querySelector","idea":"The compiler hasn't read your HTML. It doesn't know what's on the page.","soloLee":true,
"notas":{"2":"There may be nothing by that name: `null`. And if there is, all it knows is that it's an `Element`, some piece or other."},
"traduce":"There are two complaints. That it may not be there. And that just any `Element` doesn't have a `value`: that belongs to boxes."}
```

The page is **from outside**, like the data in chapter 15. And you treat it the same way: by asking.

### 2 · Asking

The pieces of a page are classes that exist when the program runs: `HTMLInputElement` is a box, `HTMLButtonElement` is a button. With them, `instanceof` does work.

```{literalinclude} ../programs/19-page-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/19-page-2.json","titulo":"From “something” to “a box”","etiqueta":"2 · instanceof","idea":"Two questions, and each one teaches something.","soloLee":true,"sinFichas":true,
"notas":{"2":"Either it isn't there, or it's some piece or other.","3":"It isn't there. Better to stop here, with a clear message.","5":"It's there. But what is it?","6":"It's a box: now `value` can be used."}}
```

### 3 · A single boundary

Doing that with every piece gets tiring. We write it once, with a blank:

```{literalinclude} ../programs/19-page/find.ts
:language: typescript
```

What's new is `type: new () => T`. It means “give me a class, and `T` will be whatever that class makes”. So `find("#grade", HTMLInputElement)` returns an `HTMLInputElement`, and it's really been checked.

You'll see `document.querySelector("#grade") as HTMLInputElement` out there. It's shorter, and it's taking it on faith. The day someone changes the HTML, the error will show up far from here.

### 4 · Event, state, draw

A “Like” button. This page is **real**: it works with the program next to it. Click the button and watch which lines run.

```{anywidget} ../widgets/pagina.mjs
{"archivo":"datos/paginas/19-page-votes.mjs","titulo":"Like","etiqueta":"4 · A button","idea":"The state is a single variable, `votes`.","toca":"The program is all set up and waiting. **Click the button.**",
"notas":{"12":"Someone clicked. First of all, change **the state**.","13":"The state already has another value, but look at the page: it hasn't found out yet.","8":"Now it draws: it looks at the state and writes."},"fin":"Done. It goes back to waiting, without using anything up. Press “Back to the page” and click it again."}
```

`addEventListener` doesn't run the function: it writes it down for later. When someone clicks, it will go to the task queue from chapter 17.

Why not read the votes from the screen and add one? Because on the screen it says “1 vote”, which is text for people. The one that knows is the state. The screen **only shows**.

### 5 · With a box

Now, a page that asks for grades and works out the average. Try it with a comma, `7,5`, with `ten` and with the box empty.

```{anywidget} ../widgets/pagina.mjs
{"archivo":"datos/paginas/19-page-grades.mjs","titulo":"The class average","etiqueta":"5 · A form","idea":"`readGrade` is the function from chapter 15: the boundary.","toca":"Type a grade and click “Add”. Try making a mistake too.",
"notas":{"21":"A form, if you don't tell it anything, reloads the whole page. With this, it doesn't.","22":"What's in the box is **always a string**. It goes through the boundary.","23":"Did a grade come out?","24":"No. The state keeps the grades it had and adds a notice.","26":"Yes. A new state, with one more grade and no notice.","27":"The box is emptied for the next one.","29":"The state is ready. Now it has to be shown.","14":"`draw` doesn't know what happened. It only looks at the state.","15":"The grades, one after another.","16":"The average, if there are any.","17":"And the notice. If there isn't one, it's left empty, and that way the previous one **erases itself**."},"fin":"One complete round. Go back to the page and try something else."}
```

`draw()` writes everything every time, even if only one thing has changed. It looks wasteful, and it's a great advantage: the page **can't** end up half updated, with an old notice next to a new grade.

### 6 · Other people's text

There are two ways to put text on the page, and one is dangerous:

| | If someone types `<img src=x onerror="…">` as their name |
|---|---|
| `textContent` | You see those letters, just as they are |
| `innerHTML` | The browser takes it for HTML and **runs** whatever is inside |

With `innerHTML`, anyone who types on your page can put their program in everybody else's browser. Anything that comes from a person, always with `textContent`.

### 7 · Taking it to the browser

Node knows how to erase types. **A browser doesn't**: you have to give it JavaScript. `tsc` does that.

In `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "es2024",
    "module": "esnext",
    "moduleResolution": "bundler",
    "lib": ["es2024", "dom"],
    "types": [],
    "outDir": "web",
    "rewriteRelativeImportExtensions": true,
    "verbatimModuleSyntax": true
  },
  "files": ["grades.ts"]
}
```

When you run `npx tsc`, the same files turn up in the `web` folder without types, and with the `import`s ending in `.js`. What's still missing is the page, `web/index.html`:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Grades</title>
<form id="form">
  <label for="box">Grade</label>
  <input id="box">
  <button>Add</button>
</form>
<p id="notice"></p>
<p id="list"></p>
<p id="average"></p>
<script type="module" src="grades.js"></script>
</html>
```

The `charset` line looks like decoration. Without it, a name like “José” can come out as “JosÃ©”.

Another detail: modules don't load if you open the file with a double click. You need a server, even if it's on your own computer. Python is enough: `python3 -m http.server`, from the `web` folder.

Large projects use a tool that does all this and reloads the page while you type. The best known is Vite.

:::{admonition} What about React?
:class: seealso
You'll see many pages made with React, Vue or Svelte. The basic idea is the one in this chapter: a state, and a function that says how it looks. What they add is drawing **only what has changed**, and doing it with thousands of pieces.

If you understand event → state → draw, you already know what they're about.
:::

## Connections

- `draw()` is a function in the mathematical sense: the same state, the same screen. *screen = f(state)*.
- All the viewers in this book are made like this. In the last chapter we'll open one up.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"haskell","ruta":"/en/chapters/io","texto":"Keeping what calculates apart from what touches the world."},
{"libro":"go","ruta":"/en/chapters/chat","texto":"The other side: a server that handles many people at once."}
]}
```

## What is still missing

You tested the page yourself, by hand: `7,5`, `ten`, the empty box.

A month from now you'll change one line. Will you test everything again? And a year from now, with fifty screens?

## Exercises

1. **What is state?** On a page with a stopwatch, say what is state and what can be worked out from it: the seconds that have gone by, the text “02:35”, whether it's running, the color of the button.

2. **One more button.** Next to “Like”, add a button that sets the votes to zero. Which three things do you have to write?

3. **Where's the bug?** Someone wrote this. It works until there are ten votes. Why?

   ```typescript
   button.addEventListener("click", () => {
     const before = Number(count.textContent?.slice(0, 1));
     count.textContent = before + 1 + " votes";
   });
   ```

4. **Removing the last one.** On the grades page, write what an “Undo” button would do, without touching `draw()`.

## Answers

1. State: the seconds and whether it's running. The text and the color are worked out. If you store something that can be worked out, sooner or later the two will stop matching.
2. The button in the HTML, finding it and saying what it does:

   ```typescript
   const zero = find("#zero", HTMLButtonElement);
   zero.addEventListener("click", () => {
     votes = 0;
     draw();
   });
   ```

3. It reads the count from the screen, and only the first digit. From “10 votes” it takes the 1, and goes back to 2. The count has to be in a variable.
4. Only the state changes:

   ```typescript
   state = { grades: state.grades.slice(0, -1), notice: "" };
   draw();
   ```
