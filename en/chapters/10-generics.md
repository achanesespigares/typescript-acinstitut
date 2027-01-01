---
title: "Generics"
subtitle: How do you say “the same thing that went in”?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

The coat check at a theater. You leave a coat and they give you back a coat. You leave an umbrella and they give you back an umbrella.

The coat check knows nothing about coats or umbrellas. It only promises one thing: **what went in is what comes out**.

## The question

We want a function that gives the first item of a list. Of any list: of strings, of numbers, of students.

What does the sign say, if we don't know what people are going to bring us?

## The idea

You leave a **blank with a name**. It's usually called `T`, for *type*.

| At the coat check | In TypeScript |
|---|---|
| “Whatever you bring…” | `<T>` |
| “…a rack full of it…” | `list: T[]` |
| “…and you take one away” | returns `T` |
| Today people brought coats | `T` is `string` |

The blank fills itself in, **on every call**. A function like this is called **generic**.

## Building it

### 1 · Without a blank, it gets lost

With what we know so far, “anything at all” is written `unknown`.

:::{tip} Predict
We give it a list of names. What type does the compiler think the first one is?
:::

```{literalinclude} ../programs/10-generics-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/10-generics-1.json","titulo":"In goes a string, out comes an unknown","etiqueta":"1 · Without a blank","idea":"We only follow `student`.","variables":["student"],"todo":true,"conError":true,
"notas":{"1":"It accepts any list. And it promises… something.","2":"It knows it's a list, and nothing else.","5":"Strings go in. We know it, and the compiler knows it.","6":"But `student` came out as `unknown`. It got lost along the way."},
"traduce":"`student` is an unknown. You have to ask before you use it.",
"corre":{"1":"The function is defined.","5":"It's given the list.","2":"It returns the first one.","6":"It's a string, of course it is.","0":"It worked. But the sign said so little that the compiler couldn't trust it."}}
```

### 2 · A blank with a name

`<T>` opens the blank. After that, `T` is used like any other type.

```{literalinclude} ../programs/10-generics-2.ts
:language: typescript
```

:::{tip} Predict
There are three calls. Turn on “Prediction” and say what each one returns.
:::

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/10-generics-2.json","titulo":"The blank fills itself in","etiqueta":"2 · <T>","idea":"The rule doesn't change. What changes is what's in `T`.","trampas":["unknown"],
"notas":{"0":"One function and three calls. In each one, the compiler looks at the list and fills in `T`.",
"1":"It's a list of strings, so `T` is `string`. It returns a string, or nothing if the list is empty.",
"2":"A list of numbers: `T` is `number`.",
"3":"A list of cards: `T` is the whole card, with its fields."}}
```

We didn't write `T` in any of the calls. The compiler **infers** it from what you give it.

The `| undefined` is there because of the empty list. It's the honesty we were missing from `grades[9]` in chapter 3.

### 3 · Two blanks

Sometimes one thing goes in and another comes out. This function goes through a list and applies whatever you say to each element:

```{literalinclude} ../programs/10-generics-3.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/10-generics-3.json","titulo":"T goes in, R comes out","etiqueta":"3 · Two blanks","idea":"`T` comes from the list. `R` comes from what your function returns.",
"notas":{"0":"`f` takes a `T` and gives an `R`. At the end there's a list of `R`.",
"1":"Strings go in. The function gives their length: a number.",
"2":"Numbers go in. Comparing them gives yes or no.",
"3":"Numbers go in and strings come out."}}
```

Look at `(n) => n.length`. We didn't say what `n` is. Since `T` is already `string`, `n` is a string, and the editor offers you `length`.

And you already knew this function: it's `map`, the one from chapter 4. If you hover over a `map` in your editor, you'll see its sign, with its blanks.

### 4 · Any type, as long as it has a grade

We want to sort from best to worst grade. It works for students, for exams… For anything **that has a grade**.

With `extends` you put a condition on the blank:

```{literalinclude} ../programs/10-generics-4.ts
:language: typescript
```

:::{tip} Predict
The third list is made of books. What will happen?
:::

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/10-generics-4.json","titulo":"Not just anything gets in","etiqueta":"4 · extends","idea":"`T extends { grade: number }` is read “T, which has at least a grade”.",
"notas":{"0":"Inside the function, `a.grade` is used. That's only fine if there's one for sure.",
"1":"Students have a grade, and a name too. Look at what comes out: it **keeps the name**.",
"2":"Exams have a grade and a unit. They come out with their unit.",
"3":"A book has no grade. There's nothing to sort it by."}}
```

Wouldn't it have been enough to ask for `{ grade: number }[]`, with no blank? To get in, yes. But on the way out you'd only know that they have a grade: the names would have been lost, as in section 1.

### 5 · Types with a blank

Types can have blanks too. Remember tagged unions? This one works for anything that can go wrong:

```{literalinclude} ../programs/10-generics-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/10-generics-5.json","titulo":"It worked or it didn't","etiqueta":"5 · Result<T>","idea":"In `Result<number>`, the blank is filled in with `number`.","variables":["r"],
"notas":{"12":"Two possibilities: it went well and there's a number, or it went badly and there's a reason.","13":"It went well. `value` is a `number`: that's where the `T` ended up.","15":"It went badly. There's a `reason`, and there's no `value`."},
"corre":{"1":"The `type` does nothing when the program runs.","3":"The function is defined.","11":"`\"7,5\"` is read.","4":"The comma is changed to a point, and it's converted.","5":"Did a number come out?","8":"Yes. It goes inside the result.","12":"Did it go well?","13":"1 is added to it, without fear."}}
```

`Result<Student>` or `Result<string[]>` would work just as well. You write it once.

In fact, you've been using a type with a blank since chapter 3: `string[]` is another way of writing `Array<string>`.

::::{div}
:class: afondo
### 6 · When it isn't needed

A blank is for **connecting** two places: what goes in and what comes out, or two things that go in. If `T` appears only once, it doesn't connect anything:

```typescript
function show<T>(x: T): void {
  console.log(x);
}
```

This is the same, and it's easier to read:

```typescript
function show(x: unknown): void {
  console.log(x);
}
```

Count how many times the letter appears. If it's one, it isn't needed.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| A blank | `function first<T>(list: T[])` | `def first[T](items: list[T])` | `fn first<T>(items: &[T])` |
| With a condition | `<T extends { grade: number }>` | `[T: HasGrade]` | `<T: HasGrade>` |
| The condition is | A shape: that it has that field | A class or a protocol | A *trait*, and you have to declare it |
| When the program runs | The blank doesn't exist | The blank does nothing | One function is built for each type |
:::

## Connections

- In math you do the same with letters. “For every number *x*…” is a blank with a name: what you say holds for whichever one you put in.
- `T extends { grade: number }` is the condition: “for every **positive** *x*…”.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"go","ruta":"/en/chapters/generics","texto":"The same blanks, in square brackets."},
{"libro":"cpp","ruta":"/en/chapters/templates","texto":"Templates: the compiler writes one function for each type."},
{"libro":"haskell","ruta":"/en/chapters/types","texto":"Where blanks are the normal thing, and are written in lowercase."}
]}
```

## What is still missing

`Student` has a name, an email and a grade. The public page needs the same thing, but **without** the email. And to correct a card, the same thing, but with everything optional.

We can write three types that are almost the same. The day `Student` gains a field, we'll have to remember the other two.

## Exercises

1. **The last one.** Write `last`, for any list. What does it return with an empty list, and what does the sign say?

2. **What's in T?** Say what `T` is in each call to `function times<T>(x: T, n: number): T[]`: `times("ha", 3)`, `times(0, 5)`, `times([1], 2)`.

3. **Is it needed?** Say in which ones the blank isn't needed:
   - `function howLong<T>(list: T[]): number`
   - `function reverse<T>(list: T[]): T[]`
   - `function same<T>(a: T, b: T): boolean`

4. **With a condition.** Write `find(list, id)`, which finds the element with that `id`. It has to work for anything that has `id: number`, and not lose the other fields.

::::{div}
:class: afondo
5. **A type with a blank.** Write `Page<T>`: a list of `T`, the page number and how many pages there are in total. Use it for a page of strings.
::::

## Answers

1. With an empty list it returns `undefined`, and the sign warns you:

   ```typescript
   function last<T>(list: T[]): T | undefined {
     return list[list.length - 1];
   }
   ```

2. `string`, `number` and `number[]`. In the last one, `T` is the whole list, and a list of lists comes out.
3. It isn't needed in `howLong`: `list: unknown[]` is enough. In `reverse` it is, because it connects what goes in with what comes out. In `same` it connects the two inputs: that's why `same(1, "1")` doesn't compile.
4. The condition, and the type that comes back:

   ```typescript
   function find<T extends { id: number }>(list: T[], id: number): T | undefined {
     return list.find((x) => x.id === id);
   }
   ```

::::{div}
:class: afondo
5. Just like `Result`:

   ```typescript
   type Page<T> = { items: T[]; page: number; total: number };

   const p: Page<string> = { items: ["Ana", "Leo"], page: 1, total: 4 };
   ```
::::
