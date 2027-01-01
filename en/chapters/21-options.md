---
title: "Configuring the compiler"
subtitle: How closely do you want it to look?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} In depth
You can leave this chapter for a second reading. If you're in a hurry, copy the configuration in section 3.
:::

## Starting point

A car warns you if you leave the lights on, if you aren't wearing your seat belt, if you drift out of your lane.

Some of the warnings can be turned off. Would you turn them off?

## The question

You can tell the compiler how closely it has to look. Where do you say so? And what's a good choice?

## The idea

You write it in a file, `tsconfig.json`, in the project's folder. That way you don't have to repeat it every time, and everyone who works on it gets **the same warnings**.

With that file, typing `npx tsc` is enough.

## Building it

### 1 · The switches

This program has six bugs. None of them can be seen at a glance, and all of them are the kind that happen.

:::{tip} Predict
Turn them all off. How many bugs does the compiler see? Then turn them on one at a time.
:::

```{anywidget} ../widgets/opciones.mjs
{"archivo":"datos/opciones/21-options-1.json","titulo":"The same program, different eyes","etiqueta":"1 · Five options","idea":"It starts the way TypeScript 7 comes: with only `strict`. Turn things on and off.","puestas":["strict"],
"dice":{"strict":"The main one. No hidden `any`s and no unchecked gaps. **It's already on.**",
"noUncheckedIndexedAccess":"It doesn't trust lists: `grades[0]` may not be there.",
"exactOptionalPropertyTypes":"With `?`, a field may be missing. But it can't be there **and** be `undefined`.",
"noImplicitReturns":"If one path returns something, they all have to.",
"noUnusedLocals":"It points out what you've written and don't use."},
"explica":{"7006":"You haven't said what `name` is. Without that it would be an `any`, and the compiler would stop looking.","2322:18":"`guardian` says it's a string, and it is `null`.","2322:6":"The list may be empty. Then there's no number to return.","2375":"`nickname` may not be there. What it can't do is be there and be `undefined`.","7030":"With size L it returns 12. With the others, nothing.","6133":"`vat` is written down and not used. Did you forget to add it?"}}
```

Try this: leave `noUncheckedIndexedAccess` on and turn off `strict`. The error on line 6 disappears. Without `strict`, the compiler doesn't even tell “a number” from “a number or nothing”, so it has no way of warning you. **Some options lean on others.**

### 2 · Which ones to turn on

| Option | Do I turn it on? |
|---|---|
| `strict` | Always. In TypeScript 7 it's already on; in old projects, check that nobody has turned it off |
| `noUncheckedIndexedAccess` | Yes, in new projects. It forces you to ask more, and it's almost always right |
| `noImplicitReturns` | Yes |
| `noUnusedLocals` | It's a matter of taste. It's annoying while you write; many people leave it to a separate tool |
| `exactOptionalPropertyTypes` | If you can afford it. Some libraries aren't ready for it |

In chapter 3 you thought about what you gain and what you lose with `noUncheckedIndexedAccess`. If you create a project with `npx tsc --init`, it's already on.

### 3 · To get started

A project that runs with Node:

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

| Line | What it's for |
|---|---|
| `target` | Which JavaScript is understood by whatever is going to run it |
| `module` | Which rules the `import`s follow |
| `types` | So that it knows what comes with Node. You have to install it: `npm install -D @types/node` |
| `noEmit` | Only check. Node already erases the types |
| `allowImportingTsExtensions` | Lets you write `"./grades.ts"` |
| `verbatimModuleSyntax` | Forces you to write `type` when you import types (chapter 18) |
| `erasableSyntaxOnly` | Bans what can't be erased, like `enum` (chapter 14) |

For a page, start from the configuration in chapter 19 and add the last three lines of this one.

### 4 · A single button

Two guards, two commands. One is better. In `package.json`:

```json
{
  "type": "module",
  "scripts": {
    "types": "tsc",
    "tests": "node --test",
    "check": "npm run types && npm run tests"
  }
}
```

With `npm run check` the types are checked and the tests are run. The `&&` means “and if that went well, the next one”.

The step that changes a project is having this run **by itself**, every time someone uploads a change. On GitHub you do it with *Actions*.

### 5 · A project that already exists

Nobody moves a thousand files from JavaScript to TypeScript in one afternoon. You can go little by little:

1. **One file.** Write `// @ts-check` on the first line of a `.js`. The compiler looks at it, right in your editor, without changing anything else.
2. **With hints.** In JavaScript, types can go in a comment:

   ```javascript
   // @ts-check

   /** @param {number} n */
   function double(n) {
     return n * 2;
   }
   double("2");
   ```

   Here it already warns you: a string isn't a number.
3. **The mix.** With `allowJs`, `.js` and `.ts` files live side by side. Start by moving the ones that don't depend on anyone: the ones at the bottom of the drawing in chapter 18.
4. **Tightening.** If `strict` gives five hundred errors, turn it off, and turn it on folder by folder. What matters is that the number **goes down**, and that new code is strict from day one.

### 6 · Silencing a warning

Sometimes the compiler isn't right, or you don't have time. From best to worst:

| | What it does |
|---|---|
| One more question | It fixes it. Always look at this first |
| `// @ts-expect-error · the reason` | It silences **that line**, and lets you know the day it's no longer needed |
| `// @ts-ignore` | It silences that line, forever |
| `any` | It silences everything that data touches |
| Turning off the option | It silences the whole project |

And write down the reason. Whoever reads it a year from now won't know why. It will probably be you.

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| The file | `tsconfig.json` | `pyproject.toml` | `Cargo.toml` |
| Strict mode | `strict` | `mypy --strict` | You can't turn it off |
| Silencing a line | `// @ts-expect-error` | `# type: ignore` | `#[allow(…)]`, only for warnings |
| Looking for slips | ESLint | Ruff | Clippy |
:::

## Connections

- It's like choosing your axioms. With fewer, you can “prove” that almost anything is fine. With more, some things no longer get through, and what does get through is worth more.
- An error that shows up as you type costs a minute. The same error in a customer's hands costs an afternoon. The switches move errors **to the left**, where they're cheap.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/en/chapters/sanitizers","texto":"In C, the switches that bring memory bugs into view."},
{"libro":"cpp","ruta":"/en/chapters/testing","texto":"Tests and compiler warnings, in C++."}
]}
```

## What is still missing

Now you have it all: types, boundary, waiting, modules, page, tests and configuration.

We've seen each thing separately, in a small example. The hardest part is still to come, and the most fun: **putting them together**.

## Exercises

1. **Who sees it?** Say which option catches each one: `const x: string = undefined`; a variable that isn't used; `list[3].toFixed()`; `function f(a) {}`.

2. **Two and one.** Why is it no use turning on `noUncheckedIndexedAccess` without `strict`?

3. **Fix them.** Correct the six bugs in the program in section 1.

4. **Which one would you use?** A library you've installed has a type wrong. You know the call is correct and the compiler complains. It's just one line.

## Answers

1. `strict`, `noUnusedLocals`, `noUncheckedIndexedAccess` and `strict`.
2. That option turns `number` into `number | undefined`. Without `strict`, those two things are the same as far as the compiler is concerned.
3. One way:

   ```typescript
   function greet(name: string): string {
     return "Hello, " + name;
   }

   function first(grades: number[]): number | undefined {
     return grades[0];
   }

   function price(size: string): number {
     return size === "L" ? 12 : 10;
   }

   type Card = { name: string; nickname?: string };
   const ana: Card = { name: "Ana" };
   const guardian: string | null = null;

   console.log(greet(ana.name), first([]), price("S"), guardian);
   ```

   The compiler can't fix the `vat` part. You have to ask yourself whether it wasn't needed or whether someone forgot to add it.
4. `// @ts-expect-error`, with the reason. When the library is fixed, the compiler will let you know that you can take it out.
