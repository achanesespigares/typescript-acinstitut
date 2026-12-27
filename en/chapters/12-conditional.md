---
title: "Conditional types"
subtitle: What if it depends on what goes in?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} In depth
You can leave this chapter for a second reading. You'll use it more for **reading** other people's types than for writing your own.
:::

## Starting point

A machine sorts oranges. It has a single rule: “does it fit through this hole? Into the juice. No? Into the box”.

You tip in a whole sack. The machine looks at them **one at a time**.

## The question

We have `string | number | null | undefined` and we want to take out the gaps. Not from one particular type: from any.

Can you ask a question inside a type?

## The idea

| In the machine | In TypeScript |
|---|---|
| Does it fit through the hole? | `T extends null` |
| Into the juice | `? never` |
| Into the box | `: T` |
| The sack | A union |

It has the same shape as the `? :` you already use with values: question, yes, no. But this one is settled by the compiler, and when the program runs there's nothing left of it.

## Building it

### 1 · Taking out the gaps

`T extends null | undefined` is read “does `T` fit in `null | undefined`?”.

```{literalinclude} ../programs/12-conditional-1.ts
:language: typescript
```

:::{tip} Predict
Turn on “Prediction”. What comes out with each of the four?
:::

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/12-conditional-1.json","titulo":"One at a time","etiqueta":"1 · Asking","idea":"In the rule, the branch each piece comes out of is highlighted.",
"notas":{"0":"Four pieces in the sack.",
"1":"A string doesn't fit in `null | undefined`. It comes out of the “no”: it stays as it was.",
"2":"Neither does a number.",
"3":"`null` does fit. Out comes `never`: no tiles.",
"4":"And so does `undefined`.",
"fin":"The ones that are left are put together. A union with `never` adds nothing, so they **disappear**."}}
```

This is the good thing about `never` that we left pending in chapter 9: in a union, it's the way to **erase**.

TypeScript already comes with one that does this, `NonNullable`.

### 2 · Keeping a few

In a chat there are four kinds of message. We only want the ones that have text.

```{literalinclude} ../programs/12-conditional-2.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/12-conditional-2.json","titulo":"The ones with text","etiqueta":"2 · Filtering","idea":"`U` is `{ text: string }`. “Fits” means “has at least that”.",
"notas":{"0":"Four kinds of message.",
"1":"Someone who joins doesn't say anything. Out.",
"2":"It has `text`. It stays.",
"3":"A photo with its caption: it has `text` too. Having a `width` as well does no harm.",
"4":"Someone who leaves doesn't write anything either.",
"fin":"Two. And if tomorrow there are audio messages with text, they'll get in by themselves."}}
```

This one comes ready-made too: it's called `Extract`. The opposite one, `Exclude`, takes out the ones that fit.

### 3 · Looking inside

The question can have a blank in it. `infer X` means: “if it fits, **tell me what's here**, and call it X”.

```{literalinclude} ../programs/12-conditional-3.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/12-conditional-3.json","titulo":"What's in the list?","etiqueta":"3 · infer","idea":"The question is: are you a list of something? Of what?","trampas":["never"],
"notas":{"0":"Three separate types, one after another.",
"1":"It's a list. What's inside is strings: `X` is `string`.",
"2":"A list of lists. **One** layer is taken off, and a list is left.",
"3":"It isn't a list. It comes out just as it was."}}
```

With the same idea you can get what a function returns. This is, almost letter for letter, the `ReturnType` from the previous chapter:

```typescript
type Returns<F> = F extends (...args: never[]) => infer R ? R : never;
```

“Are you a function? And what do you return?”

### 4 · The trap in the sack

We want a list that can hold strings and numbers, mixed together. This looks like it should work:

:::{tip} Predict
Is “a list of strings and numbers” the same as “a list of strings, or a list of numbers”?
:::

```{literalinclude} ../programs/12-conditional-4.ts
:language: typescript
```

```{anywidget} ../widgets/maquina.mjs
{"archivo":"datos/calculos/12-conditional-4.json","titulo":"Two lists, not one","etiqueta":"4 · It gets split up","idea":"The question is trivial: everything fits in `unknown`. What matters is that they go through **one at a time**.","trampas":["(string | number)[]"],
"notas":{"0":"A union of two.",
"1":"`string` goes in, alone. Out comes a list of strings.",
"2":"`number` goes in, alone. Out comes a list of numbers.",
"fin":"Either one thing or the other. `[\"Ana\", 9]` is neither of the two, and it **doesn't compile**."}}
```

To send the whole sack in at once, you wrap both sides in square brackets:

```typescript
type List<T> = [T] extends [unknown] ? T[] : never;
```

Now it gives `(string | number)[]`. It looks strange, but when you come across brackets like these in someone else's code, you'll know what they do: they keep it from being split up.

:::{admonition} The same idea elsewhere
:class: seealso
| | Deciding with types | When |
|---|---|---|
| TypeScript | `T extends U ? A : B` | While compiling |
| C++ | `std::conditional_t<cond, A, B>` | While compiling |
| Python | There is none: `@overload` is used, case by case | `mypy` or `pyright` looks at it |
:::

## Connections

- It's a **piecewise** function: “if x < 0, this; if not, that”. Except that here x is a type.
- And passing a union through piece by piece is the **distributive** property: *f*(A ∪ B) = *f*(A) ∪ *f*(B).

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"cpp","ruta":"/capitulos/conceptos","texto":"Another way of asking a type questions."},
{"libro":"haskell","ruta":"/capitulos/map-filter","texto":"Filtering a list: the same thing, with values."}
]}
```

## What is still missing

We've passed the pieces of a **union** through one at a time.

An object has pieces too: its fields. `Partial` put a question mark on each one. How do you say “for each field”?

## Exercises

1. **By hand.** What comes out? `Something<string | null>`, `Something<null>`, `Something<boolean>`.

2. **The opposite one.** Write `Minus<T, U>`, which takes out of `T` whatever fits in `U`. What does `Minus<"S" | "M" | "L", "M">` give?

3. **Inside the box.** In chapter 10 there was a `Result<T>`. Write `Value<R>`, which gets the `T` out: `Value<Result<number>>` has to be `number`.

4. **Two, not one.** With the `List` in section 4, the one that splits things up, what does `List<boolean>` give? Hint: `boolean` is a union.

## Answers

1. `string`; `never`, because nothing is left; and `boolean`, which has no gaps to take out.
2. It's `Only`, with the branches swapped. It gives `"S" | "L"`:

   ```typescript
   type Minus<T, U> = T extends U ? never : T;
   ```

3. By asking about the shape of the good result:

   ```typescript
   type Value<R> = R extends { ok: true; value: infer X } ? X : never;
   ```

   `Result<number>` is a union of two. The good one gives `number`, the bad one gives `never`, and `number` is what's left.
4. `false[] | true[]`. `boolean` is `true | false`, and they go through separately. A list with both of them wouldn't be allowed.
