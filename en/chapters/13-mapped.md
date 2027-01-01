---
title: "Transforming a whole type"
subtitle: What if I do it field by field?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} In depth
You can leave this chapter for a second reading. The ready-made types in chapter 11 will take you a long way.
:::

## Starting point

A label printer. You give it the class list and a template: “Desk of ____”.

You don't write thirty labels. You write **one**, and the machine repeats it with each name.

## The question

We have a type with three fields and we want another one with all three fields changed in the same way.

How do you write “for each field, this”?

## The idea

| In the printer | In TypeScript |
|---|---|
| For each name on the list | `[K in keyof T]` |
| The blank in the template | `K` |
| What gets printed | What comes after the `:` |
| What you already knew about that student | `T[K]` |

It's a loop. It looks like `for (const k of fields)`, but it goes through a type. It's called a **mapped type**.

## Building it

### 1 · Inside Partial

```{literalinclude} ../programs/13-mapped-1.ts
:language: typescript
```

Let's take it slowly: **for each `K`** among the fields of `T`, a field that's called `K`, that **may be missing** (`?`), and that holds **the same as it did before** (`T[K]`).

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/13-mapped-1.json","titulo":"One template, three fields","etiqueta":"1 · For each field","idea":"`K` is `\"name\"`, then `\"email\"` and then `\"grade\"`.",
"notas":{"0":"`T` is `Student`, with three fields.",
"1":"`K` is `\"name\"`, and `T[K]` is `string`.",
"2":"`K` is `\"email\"`.",
"3":"`K` is `\"grade\"`, and `T[K]` is `number`.",
"fin":"It's `Partial`. The one that comes with TypeScript is written like this, with different letters."}}
```

### 2 · Changing what's inside

In a form on a web page, everything people type is a string. The grade too.

:::{tip} Predict
We've only changed `T[K]` to `string`. Which field will notice the difference?
:::

```{literalinclude} ../programs/13-mapped-2.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/13-mapped-2.json","titulo":"Everything is a string","etiqueta":"2 · Another type","idea":"The names are kept. What's inside isn't.","trampas":["grade: number"],
"notas":{"0":"The same three fields.","1":"It was already a string.","2":"So was this one.","3":"Here's the change: the grade **arrives as a string**.","fin":"And that's why `read` needs `Number(f.grade)`. If you forget it, it doesn't compile."}}
```

Remember the two tickets that cost “212” in chapter 2? This type is the vaccine.

### 3 · Changing the name

With `as` you can give each field another name. And you can build it by joining pieces of text, just as you do with JavaScript's backticks.

An app wants to know about every change to the card: `changeName`, `changeEmail`, `changeGrade`.

```{literalinclude} ../programs/13-mapped-3.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/13-mapped-3.json","titulo":"Names made to order","etiqueta":"3 · as","idea":"`Capitalize` puts the first letter in uppercase.",
"notas":{"0":"Out of each field comes a function.",
"1":"Out of `name` comes `changeName`. It takes a string, because that's what the name is.",
"2":"Out of `email`, `changeEmail`.",
"3":"Out of `grade`, `changeGrade`. And this one takes a **number**.",
"fin":"Add a field to `Student`, and the compiler will ask you for its alert."}}
```

`string & K` is there because the name of a field might not be a string. It means: “`K`, as long as it's a string”.

On line 9 of the program, `value.toFixed(1)` compiles without anyone having said that `value` is a number. It knows from the template.

### 4 · Taking out fields

If the name turns out to be `never`, the field doesn't come out. We already know how to ask, so we put the two pieces together: **looping** and **asking**.

A game has data and it has functions. To save it, you only need the data.

```{literalinclude} ../programs/13-mapped-4.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/13-mapped-4.json","titulo":"Only the data","etiqueta":"4 · Looping and asking","idea":"For each field: is it a function? Then, out.",
"notas":{"0":"Two pieces of data and two functions.","1":"A string. It stays.","2":"A number. It stays.","3":"A function: its name turns into `never`, and it doesn't come out.","4":"Another one. Same thing.","fin":"Exactly what can be saved."}}
```

### 5 · Taking off marks

Just as you put on a `?`, you take it off with a minus in front:

| Template | It does this | Comes ready-made |
|---|---|---|
| `[K in keyof T]?: T[K]` | Everything may be missing | `Partial` |
| `[K in keyof T]-?: T[K]` | Nothing may be missing | `Required` |
| `readonly [K in keyof T]: T[K]` | Nothing can be changed | `Readonly` |
| `-readonly [K in keyof T]: T[K]` | It can be changed again | No |

### 6 · Is it worth it?

With this you can write enormously long types that hardly anyone understands. Before you do, three questions:

- **Does it exist already?** Look at the table in chapter 11.
- **How many times will you use it?** For just one place, three fields written by hand are easier to read.
- **Will the reader understand it?** A type that nobody understands doesn't protect: it gets in the way.

Types are there so that the program can be understood. If they complicate it, they're on the wrong side.

:::{admonition} The same idea elsewhere
:class: seealso
| | For each field… | When |
|---|---|---|
| TypeScript | `{ [K in keyof T]: … }` | While compiling |
| Python | `{k: f(v) for k, v in card.items()}` | When the program runs, and with values |
| Rust | A `#[derive(…)]`, which writes code for you | While compiling |
:::

## Connections

- It's the `map` you use with lists, but with the fields of a type. The same template for each one.
- `Partial`, `Pick` and company are no longer magic. In your editor, click on `Partial` while holding Ctrl or Cmd: it takes you to its line.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"haskell","ruta":"/en/chapters/map-filter","texto":"map and filter, with actual lists."},
{"libro":"rust","ruta":"/en/chapters/traits","texto":"Asking the compiler to write code for you."},
{"libro":"python","ruta":"/en/chapters/dictionaries","texto":"Going through the keys of a dictionary, when the program runs."}
]}
```

## What is still missing

In this part, the compiler has done real work: it has asked, gone through fields and made up names.

And all of that happened **before** running. When the program starts, what's left of `Student`, of `Alerts` and of `T`?

Nothing. And it's a good idea to know what that means.

## Exercises

1. **What comes out?** With `type Point = { x: number; y: number }`: `{ [K in keyof Point]: string }` and `{ [K in keyof Point]?: Point[K] }`.

2. **Checkmarks.** Write `YesNo<T>`: the same fields, with a `boolean` in each one. What would it be useful for with a form?

3. **Complete.** Write `Complete<T>`, which takes off all the question marks. Try it with `{ name: string; guardian?: string }`.

4. **Write Pick.** It has two blanks, `T` and `K`, and `K` has to be one or more of the fields of `T`. You don't have to go through `keyof T`. What do you have to go through?

5. **Only the numbers.** Write `Numbers<T>`, which leaves only the fields that are `number`. With `Student`, the result has to be `{ grade: number }`.

## Answers

1. `{ x: string; y: string }` and `{ x?: number; y?: number }`.
2. It's useful for knowing which boxes the person filling it in has already touched:

   ```typescript
   type YesNo<T> = { [K in keyof T]: boolean };
   ```

3. With a minus in front of the question mark. It gives `{ name: string; guardian: string }`:

   ```typescript
   type Complete<T> = { [K in keyof T]-?: T[K] };
   ```

4. You go through `K`, which already holds only the chosen ones:

   ```typescript
   type Choose<T, K extends keyof T> = { [C in K]: T[C] };
   ```

5. By looping and asking:

   ```typescript
   type Numbers<T> = { [K in keyof T as T[K] extends number ? K : never]: T[K] };
   ```
