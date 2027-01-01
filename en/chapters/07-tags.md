---
title: "Tagged unions"
subtitle: Which of the three is it?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

Moving day. Thirty cardboard boxes, all alike on the outside.

If someone has written “KITCHEN” on the side of a box, there's no need to open it to know where it goes.

## The question

In a store you can pay in three ways. For cash you write down how much you're given. For a card, its number. For a mobile payment, the phone number.

All three are objects. `typeof` answers `"object"` to all three. How do we tell them apart?

## The idea

By writing the name on the box.

| On moving day | In TypeScript |
|---|---|
| “KITCHEN” on the box | A fixed field: `kind: "cash"` |
| Reading the box | `payment.kind === "cash"` |
| What's inside | The other fields, different in each one |

This is called a **tagged union**. You'll also see it as *discriminated union*.

## Building it

### 1 · Three ways to pay

The three types have a `kind` field, each with its own word. Everything else is different.

:::{tip} Predict
We want the last four digits of the card. What will the compiler say?
:::

```{literalinclude} ../programs/07-tags-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/07-tags-1.json","titulo":"Three closed boxes","etiqueta":"1 · Without reading","idea":"Each tile is a way to pay.",
"notas":{"7":"It can be any of the three. Nobody has read the tag."},
"traduce":"Not every payment has a `number`. The cash one, for example, doesn't."}
```

### 2 · Reading the tag

All three have `kind`. So that's something you can ask about.

```{literalinclude} ../programs/07-tags-2.ts
:language: typescript
```

:::{tip} Predict
Turn on “Prediction” and tap the tiles that fall at each line. On line 13 nobody has asked about the mobile payment.
:::

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/07-tags-2.json","titulo":"One word is enough","etiqueta":"2 · payment.kind","idea":"You ask about one field, and the **whole** tile falls.",
"notas":{
"7":"Three possibilities. The tag is read: does it say “cash”?",
"8":"It's the cash one. It has `given`, and you can use it.",
"10":"Cash is already gone. Does it say “card”?",
"11":"Card: now there is a `number`.",
"13":"Neither cash nor card. It's the mobile payment, and it has `phone`."},
"corre":{
"1":"When the program runs, the `type` lines do nothing.","2":"Neither does this one.","3":"Or this one.","4":"Or this one.","6":"The function is defined.",
"16":"Paying by card.","17":"Paying with a phone.",
"7":["The tag says “card”. It isn't cash.","The tag says “mobile”. It isn't cash."],
"10":["Card? Yes: it goes in.","Card? No."],
"11":"The last four digits.","13":"Mobile is what's left."}}
```

You asked about one word. And the compiler understood **which fields there are**: on line 11 it knows that `number` exists.

Type `payment.` in your editor inside each `if`. It will offer you different fields.

### 3 · The day the voucher arrives

A year later, the store accepts gift certificates, or vouchers. Someone adds the type `Voucher`. And forgets about the receipt.

This time the receipt is written with `switch`, which is the way to ask about the same thing many times: “depending on what `kind` says…”.

:::{tip} Predict
Nobody has touched the function, and yesterday it compiled. Which tile will still be standing after the `switch`?
:::

```{literalinclude} ../programs/07-tags-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/07-tags-3.json","titulo":"A tile left unattended","etiqueta":"3 · A missing case","idea":"The compiler reads the whole function and then complains.","alFinal":true,
"notas":{
"8":"Now there are four. What does the tag say?",
"10":"Cash: taken care of.","12":"Card: taken care of.","14":"Mobile: taken care of.",
"16":"This is where you come out of the `switch`. And `Voucher` **is still standing**: nobody thought about what to do with it."},
"traduce":"The function is missing a `return` at the end. It promises a string, and there's a path on which it returns nothing: the voucher's."}
```

This is the reason so many people use tagged unions. You add a case in **one** place, and the compiler takes you to the ones that have fallen short.

Keep in mind that it warned you because the function **promised** a `string`. If you don't write what it returns, the compiler writes down “a string or `undefined`”, and keeps quiet.

### 4 · A screen that can't lie

An app requests the grades over the internet. While they're on their way, it's loading. Then they arrive, or it fails.

We could store it all in a single object:

```typescript
type State = { loading: boolean; grades?: number[]; reason?: string };
```

But then you can write `{ loading: true, grades: [9], reason: "no connection" }`. Loading, with grades and with an error, all at once. What do you show?

With tags, that **can't even be written**:

```{literalinclude} ../programs/07-tags-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/07-tags-4.json","titulo":"One thing at a time","etiqueta":"4 · States","idea":"Look at line 14, right after the `switch`.",
"notas":{
"6":"It's loading, it's ready or it has failed. Just one.",
"8":"Loading: there are no grades to show, and you can't ask for them either.",
"10":"Ready: here there are `grades`.",
"12":"Failed: here there's a `reason`.",
"14":"They have **all** fallen. You can't get here, and that's why no `return` is missing. “No tiles” is called `never`."},
"corre":{
"1":"When the program runs, the `type` lines do nothing.","2":"Neither does this one.","3":"Or this one.","5":"The function is defined.",
"16":"First, loading.","17":"Then, ready, with two grades.",
"6":["The tag says “loading”.","The tag says “ready”."],
"8":"There's nothing more to say.","10":"Two grades."}}
```

Design your types so that the impossible doesn't fit. It saves you having to ask about it.

::::{div}
:class: afondo
### 5 · When there's no tag

Sometimes the objects aren't yours and have no `kind`. You can ask whether they **have** a field:

```typescript
type Circle = { radius: number };
type Rectangle = { base: number; height: number };

function area(f: Circle | Rectangle): number {
  if ("radius" in f) {
    return Math.PI * f.radius ** 2;
  }
  return f.base * f.height;
}
```

`"radius" in f` knocks down the rectangle's tile. It works, but it's more fragile. The day someone adds a `Sphere`, which also has a `radius`, the question no longer tells them apart. A tag does.

The tag doesn't have to be called `kind` or be a string, either. Any common field with a fixed value in each one will do: `ok: true` and `ok: false`, for example.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Rust | Haskell |
|---|---|---|---|
| The possibilities | Several `type`s with a `kind` field | `enum Payment { Cash(f64), … }` | `data Payment = Cash Double \| …` |
| Who writes the tag | You, by hand | The language | The language |
| Checking which one it is | `switch (payment.kind)` | `match payment` | `case payment of` |
| If a case is missing | Doesn't compile, if you promised what you return | Doesn't compile | Compiles; it warns you if you ask for warnings (`-Wall`) |
:::

## Connections

- In algebra it's the **disjoint union**: you put sets together and write down which one each element comes from. That way they never get mixed up, even if they look alike.
- A message in an app is almost always this: “someone has joined”, “they've written something”, “they've left”. Each one with its data and its tag.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/en/chapters/enums","texto":"The language writes the tag, and match forces you to deal with every case."},
{"libro":"haskell","ruta":"/en/chapters/maybe-either","texto":"Either: one thing or the other, each with its name."},
{"libro":"python","ruta":"/en/chapters/dictionaries","texto":"A JavaScript object is a lot like a dictionary."}
]}
```

## What is still missing

A tag is great for choosing among three different things.

But there's a much more common case. A student has a name, and **sometimes** has a guardian on file. They aren't two kinds of student: it's a piece of data that may be missing.

Do you need to set all this up just for a gap?

## Exercises

1. **Shapes.** With `Circle` (`kind: "circle"`, `radius`) and `Square` (`kind: "square"`, `side`), write `area`.

2. **One more.** Add `Rectangle` to your exercise 1, without touching `area`. What does the compiler say? Fix it.

3. **What's wrong here?** Why is this union no good for telling them apart?

   ```typescript
   type Dog = { kind: string; breed: string };
   type Cat = { kind: string; color: string };
   ```

4. **The impossible.** A door can be open, closed or locked, and if it's locked you need to know who has the key. Write the types so that you can't say “open, and Ana has the key”.

::::{div}
:class: afondo
5. **It worked or it didn't.** Write `divide(a, b)`, which returns `{ ok: true, value }` or `{ ok: false, reason }`. Then use it to print the result of 10 divided by 0.
::::

## Answers

1. By asking about the tag:

   ```typescript
   type Circle = { kind: "circle"; radius: number };
   type Square = { kind: "square"; side: number };

   function area(f: Circle | Square): number {
     switch (f.kind) {
       case "circle":
         return Math.PI * f.radius ** 2;
       case "square":
         return f.side ** 2;
     }
   }
   ```

2. It says the same as with the voucher: that the function is missing a `return` at the end. You fix it with its own case: `case "rectangle": return f.base * f.height;`.
3. The tag is a `string`: any string. A dog could have “cat” written on it, so reading the tag doesn't knock any tile down. It has to be a fixed word: `kind: "dog"` and `kind: "cat"`.
4. The key only exists in the type that needs it:

   ```typescript
   type Door =
     | { state: "open" }
     | { state: "closed" }
     | { state: "locked"; who: string };
   ```

::::{div}
:class: afondo
5. The tag is `ok`:

   ```typescript
   type Division = { ok: true; value: number } | { ok: false; reason: string };

   function divide(a: number, b: number): Division {
     if (b === 0) {
       return { ok: false, reason: "You can't divide by 0" };
     }
     return { ok: true, value: a / b };
   }

   const r = divide(10, 0);
   console.log(r.ok ? r.value : r.reason);
   ```

   It prints `You can't divide by 0`. And nobody can use `r.value` without having looked at `r.ok` first.
::::
