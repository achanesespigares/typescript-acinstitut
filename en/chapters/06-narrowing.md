---
title: "Narrowing a type"
subtitle: What could be in the box?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

Have you ever played that game where you guess the mystery character? You have a board full of faces in front of you, and you ask questions.

“Are they wearing glasses?” No. And you knock down everyone who is wearing glasses.

You don't know who it is. But you do know who it **isn't**, and every question leaves fewer tiles standing.

## The question

In the previous chapter we learned to say “a number **or** a string can come in here”. That's great for whoever calls the function. But inside it, what do you do with something when you don't know what it is?

You ask. And the good thing is that TypeScript **listens to the answers**.

## The idea

| In the game | In TypeScript |
|---|---|
| The faces on the board | The possible types: `number \| string` |
| “Are they wearing glasses?” | `if (typeof price === "string")` |
| Knocking tiles down | The type **narrows** |
| Only one is left | Now you can use it without fear |

The compiler plays this game by reading your program, without running it. At every line it knows which tiles are still standing.

## Building it

### 1 · If you don't ask, it won't let you

A store keeps its prices in two ways. The old ones are numbers: `3.5`. The ones that come from the form are strings, and with a comma, because its customers are in Spain: `"1,20"`.

We want a function that turns them all into numbers. First try: change the comma to a point.

:::{tip} Predict
The function takes a number or a string. What will the compiler say about `price.replace`?
:::

```{literalinclude} ../programs/06-narrowing-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-narrowing-1.json","titulo":"Two tiles standing","etiqueta":"1 · Without asking","idea":"Each tile is something `price` could be. Move forward one step.",
"notas":{"2":"`price` can be either of the two. The compiler isn't going to assume anything."},
"traduce":"Only strings know how to do `replace`. And `price` can also be a number."}
```

With `"1,20"` it would have worked. But the compiler doesn't look at what you're calling it with today: it looks at **everything that could arrive**.

### 2 · Asking

`typeof` says what kind of value something is. It says so in a string: `"string"`, `"number"`, `"boolean"`…

```{literalinclude} ../programs/06-narrowing-2.ts
:language: typescript
```

:::{tip} Predict
Inside the `if` one tile is left. What about line 6, outside the `if`, where nobody has asked anything?
:::

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-narrowing-2.json","titulo":"Every line knows something","etiqueta":"2 · typeof","idea":"First, what the compiler knows. Then press “The program runs” and compare it with what really happens.",
"notas":{
"2":"It can still be either of the two. This is where we ask.",
"3":"You only get here if it was a string. The `number` tile falls, and now `replace` can be used.",
"4":"`withPoint` comes out of a `replace`, so it's a string.",
"6":"Nobody has asked whether it's a number. But if it had been a string, the function would have ended on line 4. Only `number` is left."},
"corre":{
"9":"First call, with a string.","10":"Second call, with a number.",
"2":["`\"1,20\"` has arrived. Is it a string? Yes: it goes in.","`3.5` has arrived. Is it a string? No: the block is skipped."],
"3":"It changes the comma to a point.","4":"`\"1.20\"` can now be turned into a number.","6":"It was already a number. It's returned as it is."}}
```

Line 6 is the most surprising one. The compiler has followed the paths: on the string's path there's a `return`, and there's no coming back from that. Whoever gets to line 6 came the other way.

Notice the difference between the two buttons, too. The compiler sees **what it could be**. When it runs there's **one value**, and that's that.

### 3 · Three tiles

You send a notice. It can go to one person, to several or to nobody.

:::{tip} Predict
Turn on “Prediction” in the viewer and tap the tiles that fall at each line yourself.
:::

```{literalinclude} ../programs/06-narrowing-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-narrowing-3.json","titulo":"Two questions, three tiles","etiqueta":"3 · Ruling things out","idea":"`string[]` is read “a list of strings”.",
"notas":{
"2":"Three possibilities. First question: is there nobody?",
"3":"You only get here with `null`.",
"5":"`null` already left through line 3. Two remain. Second question: is it a list?",
"6":"It's a list, so it has `length`.",
"8":"Neither `null` nor a list. It can only be a string: one person."},
"corre":{"11":"First call, with a list of two.","12":"Second call, with just one person.",
"2":["A list arrives. Is it `null`? No.","A string arrives. Is it `null`? No."],
"5":["Is it a list? Yes: it goes in.","Is it a list? No."],
"6":"It has two elements.","8":"It's a string, one person: 1."}}
```

It's a very good habit: get the odd cases out of the way **at the start**, each with its own `return`, and leave the normal one for the end.

There's a question for every pair of tiles:

| What do you want to tell apart? | Question |
|---|---|
| A string, a number, yes or no | `typeof x === "string"` |
| Whether there's nothing | `x === null`, `x === undefined` |
| A list | `Array.isArray(x)` |
| A date, an error… | `x instanceof Date` |

### 4 · The zero that slips through

A store shows how many units are left. Sometimes it doesn't know, and then `undefined` arrives.

Some people ask “is there anything?” like this, to save typing:

```{literalinclude} ../programs/06-narrowing-4.ts
:language: typescript
```

:::{tip} Predict
There are three calls: with `3`, with `undefined` and with `0`. What will the last one print?
:::

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-narrowing-4.json","titulo":"A tile that doesn't fall","etiqueta":"4 · if (units)","idea":"It compiles without a single complaint. But take a good look at line 5.",
"notas":{
"2":"There may be a number or nothing.",
"3":"There's a number here. Correct.",
"5":"Look: `number` **is still standing**. The compiler is telling you that a number can get this far too. Which one?"},
"corre":{
"8":"With 3 units.","9":"Without knowing.","10":"With 0 units: it's sold out.",
"2":["3 counts as “yes”. It goes in.","`undefined` counts as “no”.","0 **also counts as “no”**."],
"3":"There are 3 left.",
"5":["It isn't known, and it says so.","It was known perfectly well: there are zero left. And it said it doesn't know."]}}
```

In an `if`, `0`, the empty string `""`, `null` and `undefined` all count as “no”. The item is sold out and the store says “We don't know”.

The program compiles, because there's no type error. But the clue was there: a tile standing where you didn't expect one.

The fix is to ask what you really want to know: `if (units !== undefined)`.

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-narrowing-5.json","titulo":"The right question","etiqueta":"4 · Fixed","idea":"The same program, with a different question on line 2.",
"notas":{
"2":"The question is a different one: is it something other than `undefined`?",
"3":"A number, **including 0**.",
"5":"Now it's right: it can only be `undefined`."},
"corre":{
"3":["There are 3 left.","There are 0 left. That's what it had to say."],"5":"It isn't known, and it says so.",
"8":"With 3 units.","9":"Without knowing.","10":"With 0 units.",
"2":["3 isn't `undefined`. It goes in.","It's `undefined`. It doesn't go in.","0 isn't `undefined` either. It goes in."]}}
```

### 5 · Trying it on your computer

With Node 22.18 or later, a `.ts` file runs just as it is:

```text
node 06-narrowing-2.ts
```

But be careful: Node **doesn't check the types**. It erases them and runs. The program in section 1, the one that doesn't compile, works in Node and prints `1.2`.

To have the compiler read it, you have to ask:

```text
npm install typescript
npx tsc --noEmit --strict 06-narrowing-1.ts
```

The most convenient thing is an editor like VS Code, which does it while you type. Hover over a variable and you'll see its type **at that line**: it's the same thing these viewers show.

::::{div}
:class: afondo
### 6 · When the compiler takes it on faith

The compiler reads very well, but it doesn't see everything. This program compiles without a single complaint:

```{literalinclude} ../programs/06-narrowing-6.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-narrowing-6.json","titulo":"What it believes and what there is","etiqueta":"6 · In depth","idea":"Compare line 9 in the two modes.","variables":["box.treat"],
"notas":{
"3":"In the box there may be a treat or nothing.",
"4":"Inside the function, the same.",
"7":"This is where we ask.",
"8":"There's a treat, for sure. And now a function is called.",
"9":"It still believes there's a treat. It hasn't looked at what `haveSnack` does."},
"corre":{
"1":"A treat is put in the box.","3":"Here the function is only defined. It doesn't run yet.",
"7":"There's some `\"fudge\"`. The condition is true: in we go.",
"8":"It calls `haveSnack`.",
"4":"And `haveSnack` eats it.",
"9":"In the box there's `null`. The program crashes."}}
```

When you call a function, the compiler doesn't check whether it has changed your objects behind your back. If it were suspicious of all of them, you'd have to ask again after every line. It has chosen to trust.

You don't have to: store the treat in a constant, `const treat = box.treat`, and ask about that. Nobody can change a constant.

There's another way to crash, and this one is on purpose. `price as string` means “be quiet, I know it's a string”. The compiler goes quiet. And if a `3.5` arrives:

```text
TypeError: price.replace is not a function
```

`as` doesn't convert anything or check anything. Before you write it, think about whether a question would do.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| “One thing or another” | `number \| string` | `float \| str` | An `enum` |
| Asking | `typeof price === "string"` | `isinstance(price, str)` | `match price { … }` |
| If you don't ask | Doesn't compile | Fails when it runs, or you never find out | Doesn't compile |
| Who keeps watch | `tsc`, beforehand | `mypy` or `pyright`, if you install them | The compiler, beforehand |
:::

## Connections

- It's what you do in math when you split into cases: “if x ≥ 0…, and if not…”. On each branch you know something more.
- The viewers in this chapter know nothing about TypeScript. They asked the compiler, line by line, and they show what it answered.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/en/chapters/option","texto":"A value that may be missing, and that you have to open before using it."},
{"libro":"haskell","ruta":"/en/chapters/maybe-either","texto":"The same thing, with Maybe: the type says there may be nothing."},
{"libro":"python","ruta":"/en/chapters/conditionals","texto":"The same old if, in Python."}
]}
```

## What is still missing

All these tiles were easy to tell apart: a string looks nothing like a list.

But imagine three ways to pay: by card, in cash or with your phone. All three are objects, with their fields. `typeof` answers `"object"` to all three, and knocks none of them down.

Each one needs to have its name written on it.

## Exercises

1. **Three letters.** What type is `x` at A, at B and at C?

   ```typescript
   function f(x: number | string | boolean): void {
     if (typeof x === "number") {
       // A
     } else if (typeof x === "boolean") {
       // B
     } else {
       // C
     }
   }
   ```

2. **Fix it.** The compiler says `'text' is possibly 'undefined'`. If there's no text, have it return `""`.

   ```typescript
   function shout(text: string | undefined): string {
     return text.toUpperCase() + "!";
   }
   ```

3. **Does it slip through here too?** `if (name) { return "Hello, " + name; } return "Hello";`, with `name: string | null`. Which tiles are still standing at the last `return`? Is it a bug, like the one with the zero?

4. **Always a list.** Write `asList`, which takes `string | string[]` and always returns a list. With `"Ana"`, it has to give `["Ana"]`.

5. **What year?** Write `yearOf`, which takes `Date | number`. If it's a date, it returns its year (`date.getFullYear()`). If it's a number, it's already the year.

6. **Just the right question.** What would you ask to tell these pairs apart?
   - `number | boolean`
   - `string | undefined`
   - `number[] | number`

::::{div}
:class: afondo
7. **Saving the snack.** Change the program in section 6 so that it prints `FUDGE` and doesn't crash.

8. **A trick question.** `typeof null` gives `"object"`: it's a mistake from JavaScript's early days that can no longer be fixed. If `x` is `string[] | null | number` and you ask `typeof x === "object"`, which tiles are still standing inside the `if`?
::::

## Answers

1. At A, `number`. At B, `boolean`. At C, `string`, by elimination.
2. By asking first:

   ```typescript
   function shout(text: string | undefined): string {
     if (text === undefined) {
       return "";
     }
     return text.toUpperCase() + "!";
   }
   ```

3. Both are left: `string | null`. The string that slips through is the empty one, `""`. Here it's **not a bug**: you also want to say “Hello” to someone who hasn't typed their name. The standing tile is a hint, not always a mistake. What matters is knowing why it's there.
4. With `Array.isArray`:

   ```typescript
   function asList(to: string | string[]): string[] {
     if (Array.isArray(to)) {
       return to;
     }
     return [to];
   }
   ```

5. With `instanceof`:

   ```typescript
   function yearOf(date: Date | number): number {
     if (date instanceof Date) {
       return date.getFullYear();
     }
     return date;
   }
   ```

6. `typeof x === "number"`, `x === undefined` and `Array.isArray(x)`. The opposite ones work too, like `typeof x === "boolean"` in the first pair.

::::{div}
:class: afondo
7. By storing the treat in a constant, before asking:

   ```typescript
   const treat = box.treat;
   if (treat !== null) {
     haveSnack();
     console.log(treat.toUpperCase());
   }
   ```

   The box ends up empty all the same, but you have the string put away.

8. Two: `string[]` and `null`. The compiler knows the trick and doesn't knock `null` down. One more question is needed: `x !== null`.
::::
