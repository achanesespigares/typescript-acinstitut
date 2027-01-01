---
title: "Functions"
subtitle: What do I give you, and what do you give me?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

There's a sign in a copy shop: “Bring your document as a PDF. Tell us how many copies. If you don't say anything, black and white”.

You don't know which machine they use. You don't need to: you know what to hand over and what you'll get back.

## The question

A function is a job with a name. What does its sign have to say? And what happens if it promises something and doesn't deliver?

## The idea

| In the copy shop | In TypeScript |
|---|---|
| What you have to bring | The **parameters**, with their type |
| “If you don't say anything…” | A default value |
| What you take away | The return type |
| The whole sign | The function's **signature** |

## Building it

### 1 · The sign

VAT, the sales tax in Spain, is usually 21%. Usually.

```{literalinclude} ../programs/04-functions-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/04-functions-1.json","titulo":"With VAT","etiqueta":"1 · Parameters","idea":"`vat` has a default value: 21.","todo":true,
"notas":{
"1":"The sign: it asks for a number, and another one if you like. It returns a number.",
"2":"In here, both are `number` for sure. If nobody gives `vat`, it is 21.",
"3":"`extra` comes from a calculation: another number.",
"6":"A call with one value. Fine.","7":"And another with two. Fine too.","0":"Both of them do what the sign says."},
"corre":{
"1":"Here the function is only defined.","6":"First call: just the base.","7":"Second one: the tax on bread is 4%.",
"2":["Nobody has mentioned the VAT: 21.","This time, 4."],"3":["21% of 100 is 21.","4% of 100 is 4."]}}
```

The sign is checked from both sides. On the side of whoever calls it:

| You write | It tells you |
|---|---|
| `withVat("100")` | That a number goes there, not a string |
| `withVat()` | That it expected one or two values, and there are none |
| `withVat(1, 2, 3)` | That there is one too many |

And on the side of whoever writes it. That's what comes next.

### 2 · Promising and not delivering

This function looks for a name and says what position it's in. It promises a number.

:::{tip} Predict
Is there any case where it doesn't return anything?
:::

```{literalinclude} ../programs/04-functions-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/04-functions-2.json","titulo":"A path with no way out","etiqueta":"2 · The promise","idea":"What's underlined is the promise: `number`.","todo":true,"conError":true,
"notas":{"1":"It promises to return a number. The compiler goes down every path to see whether that's true."},
"corre":{
"1":"Here the function is only defined.","9":"It looks for Eva, who isn't there.",
"2":"The loop starts.","3":["Position 0: it's Ana.","Position 1: it's Leo. And there are no more."],
"0":"The function got to the end without saying anything, and that's `undefined`."},
"traduce":"There's a path that gets to the end without any `return`, and you promised to always return a number."}
```

It's right: if the name isn't there, the loop ends and nothing is returned. We hadn't thought of that case. The compiler had.

What should it return? We could say “a number **or** nothing”, and that's the most honest answer. We'll do it in the next chapter.

That's why it's a good idea to write down what a function returns, even though the compiler can infer it: that way it checks that you're **doing what you meant to**, and not just what you wrote.

If it doesn't return anything, because it only does something, you write **`void`**.

### 3 · Small functions

Some jobs are so short that they don't even deserve a name. “Add one to every grade.” That's what the arrow, `=>`, is for.

:::{tip} Predict
Nobody has given `n` a type. Will the compiler know it?
:::

```{literalinclude} ../programs/04-functions-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/04-functions-3.json","titulo":"One grade after another","etiqueta":"3 · The arrow","idea":"`map` does the same thing with every element. `filter` keeps the ones that meet a condition.","todo":true,
"notas":{
"1":"A list of grades.",
"2":"`map` is given **a function** and uses it on every grade.",
"3":"`n` is a `number`. If the list is made of numbers, numbers are what the function will get.",
"5":"What comes out is another list. The first one stays as it was.",
"6":"`filter` also gives a list of the same type.",
"0":"Not a single type written down, and it knows them all."},
"corre":{
"1":"Three grades.","2":"`map` starts.",
"3":["The first one: 9. It returns 10.","The second one: 4. It returns 5.","The third one: 7. It returns 8."],
"5":"All three are done. Now, `filter`: the ones that are 5 or higher.","6":"Of the original ones, only the 9 and the 7."}}
```

`(n) => n >= 5` is the short form: it takes `n` and returns whether it's 5 or higher. With no braces, no `return` is needed.

The loops from the previous chapter can be written like this:

| You want to | You write |
|---|---|
| Do something with each one | `list.map((x) => …)` |
| Keep some of them | `list.filter((x) => …)` |
| Find the first one that meets a condition | `list.find((x) => …)` |
| Know whether there is one at all | `list.some((x) => …)` |

::::{div}
:class: afondo
### 4 · A function is just another piece of data

In `map` we handed over a function the way you'd hand over a number. Your own functions can ask for them too. The type of a function is its sign: `(n: number) => void`.

```{literalinclude} ../programs/04-functions-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/04-functions-4.json","titulo":"Do this three times","etiqueta":"4 · In depth","idea":"`repeat` doesn't know what it's going to do. It only knows how many times.","todo":true,
"notas":{
"1":"It asks for a number and a function.",
"2":"`action` is a function that takes a number and returns nothing.",
"3":"You call it like any other.",
"7":"Here it's given a function written on the spot.",
"8":"`n` is a `number`: the sign on `repeat` says so.","0":"Everything fits."},
"corre":{
"1":"Here the function is only defined.","7":"It's called, with a 3 and a function.","2":"The loop starts.",
"3":["Pass 1: it calls `action`.","Pass 2.","Pass 3."],"8":["And here what we gave it runs.","Again.","And the last one."]}}
```

On a web page this happens all the time: “when someone clicks this button, do this”. “This” is a function.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| The sign | `(base: number): number` | `(base: float) -> float` | `(base: f64) -> f64` |
| Default value | `vat: number = 21` | `vat: float = 21` | There are none |
| Short function | `(n) => n + 1` | `lambda n: n + 1` | `\|n\| n + 1` |
| Forgetting a `return` | Doesn't compile | Returns `None`, without a warning | Doesn't compile |
:::

## Connections

- In math, f: ℝ → ℝ is the sign, and f(x) = x² is what's inside. Knowing the first one is enough to use it.
- A good sign is half the explanation. If it's hard to write, maybe the function does too many things.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/functions","texto":"The same thing, with nobody checking the sign."},
{"libro":"haskell","ruta":"/en/chapters/maybe-either","texto":"A language where “there may be nothing” is always on the sign."},
{"libro":"mojo","ruta":"/en/chapters/functions","texto":"The sign also says whether the function can fail."}
]}
```

## What is still missing

`position` looks for a name. If it's there, it returns a number. If it isn't, it shouldn't return just any number: it should say that it isn't there.

A number **or** nothing. We're missing that “or”.

## Exercises

1. **The area.** Write `area(base, height)`. If the height isn't given, it's a square.

2. **The top grade.** Write `highest`, which takes a list of numbers and returns the largest one. What happens if the list is empty? Does the compiler warn you?

3. **What does the sign say?** Read it without looking inside: `function split(total: number, among: number = 2): number[]`. What do you have to give it? What does it return?

4. **With arrows.** With `const names = ["Ana", "Leonor", "Pau"]`, get in one line:
   - How many letters each one has.
   - The ones with more than three.

::::{div}
:class: afondo
5. **Twice.** Write `twice(f, x)`, which applies `f` to `x` and then again to the result. With “multiply by 3” and a 2 it has to give 18.
::::

## Answers

1. The default value can be another parameter:

   ```typescript
   function area(base: number, height: number = base): number {
     return base * height;
   }
   ```

2. You start with the first one and compare:

   ```typescript
   function highest(grades: number[]): number {
     let best = grades[0];
     for (const n of grades) {
       if (n > best) {
         best = n;
       }
     }
     return best;
   }
   ```

   With an empty list it returns `undefined`, and there's **no warning**: it's the white lie from chapter 3. `grades[0]` says it's a number even if there's nothing there.
3. A number, and another one if you like (if not, 2). It returns a list of numbers. We don't know how it splits, but we do know how to use it.
4. `names.map((n) => n.length)` gives `[3, 6, 3]`. `names.filter((n) => n.length > 3)` gives `["Leonor"]`.

::::{div}
:class: afondo
5. The type of `f` is its sign:

   ```typescript
   function twice(f: (n: number) => number, x: number): number {
     return f(f(x));
   }
   ```

   `twice((n) => n * 3, 2)`: first 6, then 18.
::::
