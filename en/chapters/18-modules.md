---
title: "Modules"
subtitle: What if it doesn't fit in one file?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

In a tidy kitchen every drawer has its own things: the silverware, the dish towels, the spices.

You don't empty all the drawers to fry an egg. You open the one you need and take **one** thing.

## The question

Programs grow. A file with two thousand lines is a drawer that has everything in it and where you can't find anything.

How do you divide it up? And how does one file take what's in another?

## The idea

| In the kitchen | In TypeScript |
|---|---|
| A drawer | A file: a **module** |
| What you let others take | `export` |
| Taking one thing from a drawer | `import { average } from "./grades.ts"` |
| What's at the back and is nobody else's business | Anything without `export` |

What isn't exported **can't be seen** from outside. You can change it without being afraid of breaking anyone's work.

## Building it

### 1 · Four drawers

This program works out the average of a class. It's divided up like this:

| File | It takes care of |
|---|---|
| `numbers.ts` | Rounding |
| `grades.ts` | What a student is, and the average |
| `texts.ts` | How each line is written |
| `main.ts` | Putting it all together |

:::{tip} Predict
We run `node main.ts`. Which file runs **first**?
:::

```{anywidget} ../widgets/modulos.mjs
{"archivo":"datos/modulos/18-modules-1.json","titulo":"First, whatever is needed","etiqueta":"1 · import","idea":"An arrow means “needs”. The dotted one only needs a type.","alto":236,
"sitios":{"main.ts":[180,12],"grades.ts":[80,96],"texts.ts":[280,96],"numbers.ts":[180,182]},
"notas":["`main.ts` is opened. It doesn't run yet: first Node looks at what it needs. Two files.",
"`grades.ts` is opened, and Node looks at what it needs too: `numbers.ts`.",
"`numbers.ts` doesn't need anyone.",
"Now, `texts.ts`. It needs a type from `grades.ts`, and types are erased: that arrow **doesn't count**.",
"And it needs `numbers.ts`. That's already open. It isn't opened twice.",
"They're all here. It starts running **from the bottom**: the one that doesn't need anyone.",
"`grades.ts` now has what it needs.",
"`texts.ts`, too.",
"And finally, the one we'd asked for. Everything it needs is ready.",
"Look: `numbers.ts` is used by two of them, and it was prepared **just once**."]}
```

### 2 · The dot, the slash and the ending

`"./grades.ts"` has three things in it that are easy to forget:

- The `./` means “in this same folder”. With `../` you go up one.
- You have to write the `.ts` at the end. Without it, Node can't find it: `Cannot find module`.
- With no dot and no slash, it comes from somewhere else: something that **comes with Node** or that you've **installed**.

```typescript
import { readFile } from "node:fs/promises";   // comes with Node
import { z } from "zod";                       // installed with npm install zod
import { average } from "./grades.ts";         // yours
```

What you install is listed in `package.json`. The exact versions go in `package-lock.json`. Keep both with your project: with them, someone else types `npm ci` and has **the same** as you.

### 3 · Taking a type

`Student` is a type, and types disappear. Look at the first line of `main.ts`:

```typescript
import { average, type Student } from "./grades.ts";
```

That `type` tells Node: “erase this too”. Without it, Node looks for `Student` when the program runs, and it isn't there:

```text
SyntaxError: The requested module './grades.ts' does not provide an export named 'Student'
```

If all you want from a file is types, it goes before everything else: `import type { Student } from …`.

Is it easy to forget? Very. There's a compiler option that warns you: `verbatimModuleSyntax`. We'll turn it on in chapter 21.

### 4 · How to divide things up

There's no set size. There are questions that help:

- **Can I say what it's about in one sentence, without an “and”?** “Grades” is fine. “Grades and colors” isn't.
- **Do they change at the same time?** What changes together goes together.
- **How many things does it export?** The fewer there are, the freer you are to change what's inside.

And don't be in a hurry. Start with one file. When you have trouble finding something, open another drawer.

::::{div}
:class: afondo
### 5 · The dog that chases its tail

`menu.ts` needs `prices.ts`. And `prices.ts` needs `menu.ts`. The compiler doesn't complain.

```{anywidget} ../widgets/modulos.mjs
{"archivo":"datos/modulos/18-modules-2.json","titulo":"Who goes first?","etiqueta":"5 · In depth","idea":"Each one waits for the other.","alto":172,
"sitios":{"menu.ts":[180,14],"prices.ts":[180,112]},
"notas":["`menu.ts` is opened. It needs `prices.ts`.",
"`prices.ts` is opened. It needs `menu.ts`.",
"Which is already open. It isn't opened again, so someone will have to go first.",
"It's `prices.ts`'s turn. And on line 3 it uses `currency`, which is in a file that **hasn't run yet**.",
"It never got to print anything."]}
```

The fix is hardly ever to change the order. It's to take what they share, `currency`, out into a third drawer that both of them take it from.

A circle made only of **types** does no harm: when the program runs, those arrows don't exist.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| A file | A module | A module | A module, if you declare it with `mod` |
| Letting others take it | `export` | Everything can be taken | `pub` |
| Taking | `import { average } from "./grades.ts"` | `from grades import average` | `use grades::average;` |
| This is just mine | Not writing `export` | A `_` in front, by convention | Not writing `pub` |
:::

## Connections

- The drawing with the arrows is a **directed graph**. If it has no circles, you can always line things up so that each one comes after what it needs. That's called a topological order, and it's what you've seen Node do.
- It's the same problem as college courses with prerequisites.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/modules","texto":"Python's modules, and what happens when you import them."},
{"libro":"go","ruta":"/en/chapters/packages","texto":"In Go, a circle of packages doesn't compile."},
{"libro":"haskell","ruta":"/en/chapters/modules","texto":"Exporting only what you want to be seen."}
]}
```

## What is still missing

Everything we've done so far prints letters in a black window.

People don't use black windows. They use buttons.

## Exercises

1. **Who goes first?** `a.ts` imports `b.ts` and `c.ts`, in that order. `b.ts` imports `d.ts`. `c.ts` doesn't import anyone. In what order do they run?

2. **What's missing?** `import { round } from "numbers";`, when `numbers.ts` is in the same folder.

3. **With `type` or without it.** Say where it's needed: `import { Student, average } from "./grades.ts"; const a: Student = …; average([a]);`

4. **Divide it up.** In a single file you have: the type `Product`, `priceWithVat`, `drawButton`, `readOrder`, `total` and `drawCart`. How many drawers would you make?

## Answers

1. `d`, `b`, `c` and `a`. To get to `a` you need `b`, and to get to `b` you need `d`.
2. The `./` and the `.ts`: `"./numbers.ts"`. As it stands, it looks for something installed that's called `numbers`.
3. Only on `Student`: `import { type Student, average } from "./grades.ts"`. `average` exists when the program runs.
4. One way is three. The math: `Product`, `priceWithVat` and `total`. The boundary: `readOrder`. And what people see: `drawButton` and `drawCart`. There are others. Notice that the math doesn't need to know anything about buttons, and that's going to come in very handy in chapter 20.
