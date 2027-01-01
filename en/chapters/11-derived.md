---
title: "Types made from other types"
subtitle: Why copy it, if it's already written?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

You have the class list on a sheet of paper. You copy the names by hand onto another one, for the bulletin board. And again, for the field trip.

A new student arrives. You add them to the first sheet. They aren't on the bulletin board.

## The question

It's the same with types: a copy made by hand goes out of date, and nobody tells you.

Can you say “like that one, but without the email”?

## The idea

| You want to say | You write |
|---|---|
| Like `Student`, but everything may be missing | `Partial<Student>` |
| Like `Student`, but without the email | `Omit<Student, "email">` |
| From `Student`, only the name and the grade | `Pick<Student, "name" \| "grade">` |
| The names of its fields | `keyof Student` |
| What's in its `grade` field | `Student["grade"]` |
| The type of something that already exists | `typeof SIZES` |

They're types that are **computed** from another one. If the original changes, they change by themselves.

## Building it

### 1 · The same, but everything may be missing

To correct a card you don't need to send the whole thing. Only what changes:

```{literalinclude} ../programs/11-derived-1.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derived-1.json","titulo":"Field by field","etiqueta":"1 · Partial","idea":"`Partial` takes each field and puts a question mark on it.",
"notas":{"0":"The three fields of `Student` go in.","1":"The same name and the same type. With `?`.","2":"The same.","3":"And the same.","fin":"A new type, with all three fields optional. We didn't write it: it was worked out."}}
```

You already know why it says `| undefined`: whatever may be missing has that tile.

When it runs it prints Ana's card with a 9. `{ ...student, ...change }` copies the card and puts whatever is in `change` on top.

And not just anything can sneak in: `update(ana, { grades: 9 })`, with one *s* too many, doesn't compile.

### 2 · The same, but without one thing

The class's web page is public. The email must not go out.

:::{tip} Predict
What will happen to each field?
:::

```{literalinclude} ../programs/11-derived-2.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derived-2.json","titulo":"One is left out","etiqueta":"2 · Omit","idea":"`Omit` means “leave out”.",
"notas":{"0":"The same three fields.","1":"The name gets through.","2":"The email doesn't.","3":"The grade does.","fin":"`Public` has no `email`. If someone writes it by mistake, it doesn't compile."}}
```

`Pick` works the other way around: you say which ones you want. Which should you use? Think of the day `Student` gains a field, `phone`:

- With `Omit`, the phone number **slips through** onto the public page.
- With `Pick`, it stays out until you ask for it.

For anything that everyone can see, `Pick` is the more cautious choice.

:::{warning} The type doesn't erase anything
`Public` says what your code **can use**. If you assign to `onTheWeb` a variable that carries the email inside, the email is still there when the program runs. To really remove it you have to make a new object, without it. We'll see that in part IV.
:::

### 3 · The names of the fields

We want to sort a class by whatever field the user of the page chooses: by name, by grade… Only fields that exist are allowed.

```{literalinclude} ../programs/11-derived-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/11-derived-3.json","titulo":"One less typo","etiqueta":"3 · keyof","idea":"`field` isn't just any string.","variables":["field"],"alFinal":true,
"notas":{"5":"Three tiles, taken from the fields of `Student`. Nobody wrote them by hand."},
"traduce":"`\"grades\"` isn't a field of `Student`. The field is called `\"grade\"`."}
```

`keyof` gives the names. With square brackets you ask what's in each one:

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derived-3.json","titulo":"Asking a type","etiqueta":"3 · Piece by piece","idea":"Square brackets do the same thing as in an object, but with types.",
"notas":{"0":"We have `Student`. We ask it three questions.","1":"What are your fields called? A union of three strings.","2":"What's in `grade`? A number.","3":"And in any of them? A string or a number."}}
```

### 4 · From the list to the type

In chapter 5 we wrote `type Size = "S" | "M" | "L"`. But the actual list will be needed too, to draw the store's buttons.

That makes two copies. With this, one is enough:

```{literalinclude} ../programs/11-derived-4.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derived-4.json","titulo":"The list comes first","etiqueta":"4 · typeof","idea":"From the inside out: the list, one position and any position.",
"notas":{"0":"`SIZES` exists when the program runs: it's an ordinary list. The type comes from it.",
"1":"The type of the list. Thanks to `as const`, it remembers what's at each position and that it can't be changed.",
"2":"At position 0 there's the `\"S\"`.",
"3":"At position “any number” there can be any of the three. **That's the union.**"}}
```

If tomorrow there's an XL, you add it to the list and the type finds out by itself.

There are two `typeof`s, and they're easy to mix up. In an `if`, it asks when the program runs: `typeof x === "string"`. After a `type … =`, it asks the compiler for a type.

::::{div}
:class: afondo
### 5 · Whatever is in that field

We put the blanks from the previous chapter together with `keyof`. A function that gives you the field you ask for, from any card:

```{literalinclude} ../programs/11-derived-5.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/11-derived-5.json","titulo":"Each field, its own type","etiqueta":"5 · In depth","idea":"`K extends keyof T`: K has to be a field of T. And it returns `T[K]`, whatever is in it.",
"notas":{"0":"Two blanks. The second depends on the first.",
"1":"`K` is `\"name\"`, and in the name there's a string.",
"2":"The same function. Now it returns a number.",
"3":"And now, yes or no.",
"4":"The card has no `age`. The message shows the fields there are."}}
```

The same function returns different types depending on what you ask for, and it always gets it right.
::::

:::{admonition} The ones that come ready-made
:class: seealso
| | It does this |
|---|---|
| `Partial<T>` | Everything may be missing |
| `Required<T>` | Nothing may be missing |
| `Readonly<T>` | No field can be changed |
| `Pick<T, K>` | Only those fields |
| `Omit<T, K>` | All except those |
| `Record<K, V>` | An object with those names, and `V` in each one |
| `ReturnType<typeof f>` | What the function `f` returns |
| `NonNullable<T>` | `T`, without `null` or `undefined` |
:::

## Connections

- In a spreadsheet you don't type the total by hand: you put in a formula. If a piece of data changes, the total finds out. This is a formula, with types.
- In a database, a **view** is the same thing: a table that comes from another one, without copying it.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"sql","ruta":"/en/chapters/views","texto":"A table worked out from another one."},
{"libro":"python","ruta":"/en/chapters/dictionaries","texto":"Keys and values, when the program runs."}
]}
```

## What is still missing

`Partial`, `Omit`, `Pick`… They work, and they come ready-made.

But they aren't compiler magic. They're written in TypeScript, in one line each. With two pieces we don't know yet: one that **asks** and one that **loops**.

## Exercises

1. **With the ready-made ones.** Starting from `type Book = { title: string; author: string; pages: number; read: boolean }`, write:
   - A book without `read`.
   - Only the title and the author.
   - A change, where everything may be missing.

2. **What is it?** With the same `Book`: `Book["pages"]`, `keyof Book`, `Book["title" | "read"]`.

3. **The schedule.** Write, with `Record`, an object that goes from Monday to Friday, with a list of subjects for each day. What happens if you forget Thursday?

4. **A single list.** Starting from `const SUITS = ["hearts", "diamonds", "clubs", "spades"] as const`, get the type `Suit`. What happens if you take out the `as const`?

::::{div}
:class: afondo
5. **Changing one field.** Write `withField(card, field, value)`, which returns a copy with that field changed. Make sure `withField(ana, "grade", "ten")` doesn't compile.
::::

## Answers

1. `Omit<Book, "read">`, `Pick<Book, "title" | "author">` and `Partial<Book>`.
2. `number`; `"title" | "author" | "pages" | "read"`; and `string | boolean`.
3. If a day is missing, it doesn't compile, and the message says which one:

   ```typescript
   type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
   type Schedule = Record<Day, string[]>;
   ```

4. `type Suit = (typeof SUITS)[number];`. Without `as const`, the list is an ordinary `string[]`, and `Suit` ends up as `string`: any string will do.

::::{div}
:class: afondo
5. The value has to be of the type of **that** field, `T[K]`:

   ```typescript
   function withField<T, K extends keyof T>(card: T, field: K, value: T[K]): T {
     return { ...card, [field]: value };
   }
   ```
::::
