---
title: "unknown and never"
subtitle: Anything at all, or nothing?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} In depth
You can leave this chapter for a second reading. What comes after makes sense without it.
:::

## Starting point

Two boxes.

The first one says “Contents: unknown”. You can hold it in your hands and pass it along. But before you put it in the oven, you open it.

The second one never arrives. The box doesn't exist.

## The question

In chapter 2 we met `any`: the jar painted black that lets you do anything to it. It was convenient, and it crashed.

Is there an honest way to say “I don't know what it is”?

## The idea

Think of all the tiles in the world:

| Type | Tiles standing | What you're allowed to do |
|---|---|---|
| `unknown` | All of them | Nothing, until you ask |
| `never` | None | You can't get here |
| `any` | Nobody looks | Anything, at your own risk |

## Building it

### 1 · I don't know what it is

:::{tip} Predict
It's the same program that failed in chapter 2, with one word changed: `unknown` instead of `any`. Who gives the warning now?
:::

```{literalinclude} ../programs/09-unknown-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-1.json","titulo":"The closed box","etiqueta":"1 · unknown","idea":"First, the compiler. Then, what has been avoided.","conError":true,"todo":true,
"notas":{"1":"A 17 is stored, but the label says “unknown”.","2":"The compiler takes the label at its word: it doesn't know what it is."},
"traduce":"Nobody knows what `data` is. And you can't put something in capital letters if you don't know what it is.",
"corre":{"1":"The 17 is stored.","2":"A number doesn't know how to do capital letters."}}
```

With `any`, the program compiled and failed when it ran. With `unknown`, it doesn't compile. The same ignorance, but said out loud.

### 2 · Opening it

You open it the usual way: by asking.

```{literalinclude} ../programs/09-unknown-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-2.json","titulo":"From knowing nothing to knowing something","etiqueta":"2 · Asking","idea":"Watch how the type of `data` changes.",
"notas":{
"2":"Anything at all.","3":"A string: now `length` can be used.",
"5":"It still says `unknown`. The strings have been taken away, but “everything except strings” has no name in TypeScript.",
"6":"A number: now `toFixed` can be used.","8":"Neither a string nor a number. We still don't know."},
"corre":{"1":"The function is defined.","11":"With a string.","12":"With a number.","13":"With a list.",
"2":["A string? Yes.","A string? No.","A string? No."],"3":"Three letters.",
"5":["A number? Yes.","A number? No again."],"6":"With one decimal.","8":"It's a list, and nobody had asked about lists."}}
```

It's the same as in chapter 6. The only difference is that you start with all the tiles in the world.

### 3 · Where you'll run into it

In two places, mostly.

**What comes from outside.** `JSON.parse` turns text into data. What data? It depends on the text. The compiler has no way of knowing and, for historical reasons, says `any`. Writing `: unknown` when you receive it is a very good habit.

**What you catch in a `catch`.** In JavaScript you can throw anything, not just errors. That's why `e` is `unknown`.

```{literalinclude} ../programs/09-unknown-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-5.json","titulo":"Two unknowns","etiqueta":"3 · JSON and catch","idea":"The second string is missing its closing bracket.","variables":["data","e"],
"notas":{
"4":"`data` is whatever is in the text. You can ask anything for its `typeof`.",
"6":"`e` is whatever was thrown. Nobody knows what.",
"7":"It's a real error, so it has a `name`.","9":"It wasn't an error. Odd, but possible."},
"corre":{"1":"The function is defined.","13":"A properly written string.","14":"Another one, left open.",
"2":["It tries.","It tries."],"3":["The text is read.","The text is read… and it makes no sense."],
"4":"A list. `typeof` calls lists `object`.",
"6":"It has jumped to the `catch`. Is it an error?","7":"It is: a `SyntaxError`."}}
```

We still don't know whether `data` is the list of grades we were expecting. Really checking what comes from outside is chapter 15.

### 4 · No tiles

You ask and ask, and in the end nobody is left standing. That type has a name: **`never`**.

`impossible` is a function that only accepts `never`. In other words: it can't be called with anything.

:::{tip} Predict
Why would anyone want a function that can't be called?
:::

```{literalinclude} ../programs/09-unknown-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-3.json","titulo":"None left","etiqueta":"4 · never","idea":"Look at line 17.","variables":["size"],
"notas":{
"8":"Three sizes.","9":"The S.","11":"Two remain.","12":"The M.","14":"One remains.","15":"The L.",
"17":"All taken care of: there are none left. `size` is `never`, and `impossible` accepts it."},
"corre":{"1":"The `type` does nothing.","3":"`impossible` is defined.","7":"`price` is defined.","20":"With the `\"L\"`.",
"8":"S? No.","11":"M? No.","14":"L? Yes.","15":"€12. Nobody has reached line 17."}}
```

### 5 · The alarm

Now the store brings in the XL. It's added to the type, and nothing else:

```{literalinclude} ../programs/09-unknown-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/09-unknown-4.json","titulo":"Someone is still standing","etiqueta":"5 · A missing case","idea":"Only line 1 has changed.","variables":["size"],
"notas":{
"8":"Now there are four.","9":"The S.","11":"Three remain.","12":"The M.","14":"Two remain.","15":"The L.",
"17":"Nobody should be left here. And there's the `\"XL\"`."},
"traduce":"`\"XL\"` made it to a place that nobody was supposed to reach."}
```

The error **names the missing one**. In chapter 7, the compiler said “a `return` is missing”, and you had to find out which. This one says `"XL"`.

And it also works in functions that don't return anything, where the other warning doesn't go off.

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| “I don't know what it is” | `unknown` | `object` | Hardly ever needed: `Box<dyn Any>` |
| “Don't look at this one” | `any` | `Any` | There is none |
| “You can't get here” | `never` | `Never` (since Python 3.11) | `!` |
| The alarm | A function like `impossible`, which you write | `assert_never`, ready-made | Not needed: `match` already forces you |
:::

## Connections

- If a type is a set of values, `never` is the **empty set**, ∅, and `unknown` is the set of everything.
- That's why `string | never` is `string`: a union with the empty set adds nothing. And `string | unknown` is `unknown`: it was already inside.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/exceptions","texto":"Catching an error, and knowing which one."},
{"libro":"rust","ruta":"/en/chapters/enums","texto":"When the language forces you to deal with every case."},
{"libro":"go","ruta":"/en/chapters/errors","texto":"Another way: the error is just one more value that gets returned."}
]}
```

## What is still missing

Let's write a function that gives the first item of a list. Of any list:

```typescript
function first(list: unknown[]): unknown {
  return list[0];
}
```

It works with all of them. But you give it a list of **strings** and it returns an **unknown**. You knew what went in, and on the way out it got lost.

How do you say “the same thing that went in”? That's how part III begins.

## Exercises

1. **Carefully.** Write `toCapitals(data: unknown): string`. If it's a string, in capital letters. If not, `"?"`.

2. **Does it compile?** With `let a: unknown = 5; let b: any = 5;`, say which ones do:

   ```typescript
   const c: number = a;
   const d: number = b;
   const e: unknown = "hello";
   const f: string = b;
   ```

3. **Strange unions.** What type is `number | never`? And `number | unknown`?

4. **The alarm in the receipt.** Put the function `impossible` in the `default` of the `switch` in chapter 7, the one with the voucher. Which tile does the error name?

5. **A list, of what?** Write `howMany(data: unknown): number`. If it's a list, how many elements it has. If it's a string, how many letters. If not, 0.

## Answers

1. By asking:

   ```typescript
   function toCapitals(data: unknown): string {
     return typeof data === "string" ? data.toUpperCase() : "?";
   }
   ```

2. `d`, `e` and `f` do. `c` doesn't: nobody has checked that `a` is a number. And look at `f`: `b` is 5, and it has passed for a string without a single complaint. That's `any`.
3. `number` and `unknown`.
4. `Voucher`. The `default` gets whatever hasn't fallen into any `case`, and that should have been `never`:

   ```typescript
   default:
     return impossible(payment);
   ```

   It says: `Argument of type 'Voucher' is not assignable to parameter of type 'never'.`
5. Two questions:

   ```typescript
   function howMany(data: unknown): number {
     if (Array.isArray(data) || typeof data === "string") {
       return data.length;
     }
     return 0;
   }
   ```
