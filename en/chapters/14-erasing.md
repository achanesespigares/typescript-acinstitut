---
title: "Types disappear"
subtitle: What's left when the program starts?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

To put up a building you need scaffolding. It keeps people from falling, it lets them reach every corner and it helps every wall end up in its place.

On opening day there's no scaffolding. The building stands on its own.

## The question

We've spent thirteen chapters writing types. When the computer runs the program, does it use them for anything?

## The idea

| On the construction site | In TypeScript |
|---|---|
| The scaffolding | The types |
| While it's being built | While you write, and when you run `tsc` |
| Taking down the scaffolding | **Erasing** the types |
| The building | Ordinary JavaScript |

Erasing, literally. They aren't translated, and they aren't kept anywhere.

## Building it

### 1 · Watching them go

This is what Node does with your file before running it:

```{anywidget} ../widgets/borra.mjs
{"archivo":"datos/borrados/14-erasing-1.json","titulo":"Taking down the scaffolding","etiqueta":"1 · Erasing","idea":"In color, what exists only for the compiler. Move forward and watch it fall.",
"notas":["A program with its types. What's in color won't be there when the program runs.",
"The whole `type`. `Student` no longer exists.",
"What the function asked for. Now `students` can be anything.",
"What it promised to return.",
"That `total` was a number. It still is, because it's 0. But it no longer says so anywhere.",
"And the label on the list.",
"What's left is JavaScript. The gaps are real: Node leaves spaces, so that the lines and columns don't move. And it works just the same."]}
```

That's why a TypeScript program runs exactly as fast as the same one in JavaScript: it is the same one.

And that's why Node can run a `.ts` file without having any idea about types. It crosses them out and moves on.

### 2 · What you silenced goes too

`as` and `!` are types: instructions for the compiler. They get erased as well.

:::{tip} Predict
We tell the compiler that the grade is a number. In the text it says `"9"`, in quotes. What will it print?
:::

```{anywidget} ../widgets/borra.mjs
{"archivo":"datos/borrados/14-erasing-2.json","titulo":"Three fewer promises","etiqueta":"2 · as and !","idea":"Notice what there **isn't** at the end: any check at all.",
"notas":["The compiler is at ease. We've told it three things, and it believed them.",
"“It has a name, and maybe a grade.” Erased.",
"“`grade` is a number.” Erased.",
"“And it's there for sure.” Erased too.",
"It printed 91. It was a string, and a 1 got stuck on the end. There's nobody left who could give a warning."]}
```

It's the “212” from chapter 2, by another route. There, the type gave you the clue. Here, we covered it up ourselves with the `as`.

### 3 · That's why you can't ask

It seems natural to ask “is this a `Student`?”.

```{literalinclude} ../programs/14-erasing-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/14-erasing-3.json","titulo":"Asking about a ghost","etiqueta":"3 · instanceof","idea":"`instanceof` runs. `Student`, by then, doesn't exist.",
"notas":{"4":"`x` can be anything. And we ask whether it's a `Student`."},
"traduce":"`Student` is only a type, and what's needed here is something that exists when the program runs."}
```

You can ask about what **is** there when the program runs:

| Still there | Erased |
|---|---|
| `typeof x === "string"` | `type Student = …` |
| `Array.isArray(x)` | `: number`, `: string[]` |
| `"grade" in x` | `<T>` |
| `x.kind === "card"` | `as`, `!`, `satisfies` |
| `x instanceof Date` | `keyof`, `Partial`… |

Look at the fourth one on the left. The tag on the unions in chapter 7 is **a real field**, and that's why you can ask about it.

A class, like `Date`, is on both sides: it's a type and it also exists when the program runs.

::::{div}
:class: afondo
### 4 · What can't be crossed out

A few things in TypeScript aren't scaffolding: they produce code. The best known is `enum`.

```typescript
enum Size { S, M, L }
console.log(Size.M);
```

`Size` has to exist when the program runs. Crossing it out isn't enough, and Node refuses:

```text
SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode
```

`tsc` does translate it: it writes a piece of JavaScript for you that creates the object.

To avoid surprises, there's a compiler option that bans everything that can't be erased: `erasableSyntaxOnly`. And for a closed list you already have something better, from chapter 11:

```typescript
const SIZES = ["S", "M", "L"] as const;
type Size = (typeof SIZES)[number];
```

The list exists when the program runs. The type is erased. Each thing in its place.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Java |
|---|---|---|---|
| Types, when the program runs | Have been erased | Are there, but nobody looks at them | Are there, and are checked |
| Can you ask “are you a Student”? | With a `type`, no | `isinstance(x, Student)` | `x instanceof Student` |
| And “are you a list of strings”? | No | Not directly | No: what goes between `< >` is erased too |
:::

## Connections

- It's the same in a proof: your rough work leads you to the result, and it doesn't appear in the result.
- Many of the viewers in this book have two buttons: “The compiler reads” and “The program runs”. Now you know why they are **two worlds**. All they share is the text of the program.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/how-python-works","texto":"What Python does with your file before running it."},
{"libro":"c","ruta":"/en/chapters/compiling","texto":"In C, types decide how many bytes each thing takes up."}
]}
```

## What is still missing

If there are no types when the program runs, nobody checks anything.

Inside your program that doesn't matter: the compiler already checked it, line by line. But a program receives things **from outside**. A form, a file, another website. And the compiler has never seen any of that.

## Exercises

1. **You do the crossing out.** What's left of this?

   ```typescript
   type Point = { x: number; y: number };
   function isFar(p: Point, limit: number = 10): boolean {
     return p.x > limit || p.y > limit;
   }
   ```

2. **Can you ask?** Say which of these questions work when the program runs: `typeof x === "number"`, `typeof x === "Student"`, `x instanceof Date`, `"radius" in x`.

3. **What does it print?** It compiles without complaints: `const n = "5" as unknown as number; console.log(n + n);`

::::{div}
:class: afondo
4. **Without enum.** Change `enum Day { Monday, Tuesday }` to something that can be erased, without losing the list.
::::

## Answers

1. The `type`, `: Point`, `: number` and `: boolean` disappear. The `= 10` stays: it's a value, not a type.

   ```javascript
   function isFar(p, limit = 10) {
     return p.x > limit || p.y > limit;
   }
   ```

2. The first, the third and the fourth work. The second doesn't even compile: `typeof` never answers `"Student"`. It calls any card `"object"`.
3. `55`. It's two strings stuck together. The double `as` silenced the compiler, and when the program runs there's nothing left of it.

::::{div}
:class: afondo
4. With a list and its type:

   ```typescript
   const DAYS = ["Monday", "Tuesday"] as const;
   type Day = (typeof DAYS)[number];
   ```
::::
