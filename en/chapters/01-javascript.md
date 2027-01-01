---
title: "What it adds to JavaScript"
subtitle: What if someone read your program before anyone else?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

You type a message in a hurry: “see yuo at eight”. Before you send it, your phone underlines a word.

It doesn't know where you're going or who with. It isn't there to fix your life. But it read the message before your friend did, and saved you the embarrassment.

## The question

JavaScript is the language of web browsers. It's very easygoing and very quiet: when you make a mistake, it often carries on as if nothing had happened.

What if something read the program **before** it ran and underlined whatever doesn't fit?

## The idea

| With the message | With the program |
|---|---|
| What you type | JavaScript, plus a few types |
| The spell checker | The TypeScript **compiler** |
| An underlined word | An error, with its line |
| The message that arrives | JavaScript, with no trace of the spell checker |

TypeScript is JavaScript with two more things: you can say **what each piece of data is**, and there is someone who reads it and checks it.

## Building it

### 1 · A mistake nobody sees

A baguette costs €1.50. We want three. (The prices in this book are in euros, €.)

:::{tip} Predict
There's a letter missing somewhere. Will the program stop? What will it print?
:::

```{literalinclude} ../programs/01-javascript-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/01-javascript-1.json","titulo":"The missing letter","etiqueta":"1 · Before and after","idea":"First, look at what the compiler says. Then press “The program runs” and see what would have happened without it.","todo":true,"conError":true,
"notas":{
"1":"The compiler starts reading.",
"2":"It already knows what's in `bread`: a `name`, which is a string, and a `price`, which is a number. Nobody told it: it saw it on line 1."},
"corre":{
"1":"The bread is stored.",
"2":"It looks for `prce`, and there isn't one. JavaScript doesn't complain: it gives `undefined`, which means “nothing”.",
"3":"Nothing times 3 gives `NaN`: *not a number*.",
"0":"No error at all. Just an absurd total, maybe on a customer's screen."},
"traduce":"There is no `prce` in `bread`. Did you mean `price`?"}
```

In JavaScript the program runs, and prints `Total: NaN`. The compiler, on the other hand, points at the word and even suggests the right one.

### 2 · Saying what each piece of data is

On line 1 there was no need to say anything: it was plain to see. In a function it isn't. What are `price` and `count`? You have to say so.

```{literalinclude} ../programs/01-javascript-2.ts
:language: typescript
```

It goes after the name, with a colon: `price: number`. And after the parentheses, what the function returns.

In return, anyone who uses it wrong finds out right away:

```{literalinclude} ../programs/01-javascript-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/01-javascript-3.json","titulo":"A price in quotes","etiqueta":"2 · Types","idea":"`\"1,50\"` is in quotes: it's a string. And it has a comma, the way €1.50 is written in much of Europe.","todo":true,"conError":true,
"notas":{
"1":"A function that asks for two numbers and promises another.",
"2":"In here, both of them are numbers. They can be multiplied.",
"5":"Someone calls it. Are they giving it what it asks for?"},
"corre":{
"1":"Here the function is only defined. It doesn't run yet.","5":"It's called with a string and a number.",
"2":"`\"1,50\"` times 3… It can't make sense of the comma.","0":"`NaN` again, and again without a warning."},
"traduce":"You're giving a string (`string`) to a function that asks for a number (`number`)."}
```

Notice where the underline is: not in the function, which is fine, but on **whoever calls it wrong**.

### 3 · And then, it disappears

A browser knows nothing about types. That's why, when it's done, the compiler erases them. This is what's left of the bread function:

```text
function total(price, count) {
    return price * count;
}
console.log(total(1.5, 3));
```

It's ordinary JavaScript. Types make the program neither faster nor slower. They are there to help **you**, while you write.

And that has an important consequence: when the program runs, nobody is on guard anymore. We'll see it in part IV.

### 4 · Trying it out

**Without installing anything**, in the [TypeScript Playground](https://www.typescriptlang.org/play/): you write on the left and see the JavaScript on the right.

**On your computer**, install [Node](https://nodejs.org), which runs JavaScript outside the browser. Since version 22.18 it also runs `.ts` files:

```text
node bread.ts
```

Careful, though: Node doesn't check the types. It erases them and carries on. To have the compiler read it:

```text
npm install typescript
npx tsc --noEmit --strict bread.ts
```

- `--noEmit`: just read it, don't write any files.
- `--strict`: be strict. In TypeScript 7 it's already on. We write it so that you can see it, and because in earlier versions it wasn't.

With an editor like VS Code you don't even need that: it underlines as you type, just like your phone.

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| A field that doesn't exist | Doesn't compile | Error when it gets to that line | Doesn't compile |
| Saying it's a number | `price: number` | `price: float` | `price: f64` |
| Who checks it | `tsc` | `mypy` or `pyright`, if you install them | The compiler |
| When it runs, the types… | Are gone | Are there, and nobody looks at them | Are no longer needed |
:::

## Connections

- It's the same with units in physics: if you add meters and seconds, you know it's wrong **without doing the math**.
- A spell checker doesn't know whether what you say is true. Neither does a compiler: if you charge double by mistake, it won't notice.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/how-python-works","texto":"How Python runs your program, with nobody reading it first."},
{"libro":"rust","ruta":"/en/chapters/compiling","texto":"A compiler that is stricter still."}
]}
```

## What is still missing

In the first program nobody said that `price` was a number. And the compiler knew.

How? And when do you have to tell it?

## Exercises

1. **Does it underline it?** Which of these mistakes would the compiler see before running?
   - `bread.prices`, when the field is called `price`.
   - `10 / 0`.
   - Charging for four baguettes when the customer asked for three.

2. **Add the types.** `greet` takes a name and a number of times, and returns a string.

   ```typescript
   function greet(name, times) {
     return ("Hello, " + name + ". ").repeat(times);
   }
   ```

3. **You do the erasing.** What's left of this function when the compiler takes the types out?

   ```typescript
   function half(n: number): number {
     return n / 2;
   }
   ```

4. **Explain the NaN.** A friend sees `€NaN` on a store's website. What do you think happened?

## Answers

1. Only the first one. `10 / 0` is a division between two numbers, and JavaScript gives `Infinity`. And the compiler knows nothing about how many baguettes the customer asked for.
2. The two inputs and the result:

   ```typescript
   function greet(name: string, times: number): string {
     return ("Hello, " + name + ". ").repeat(times);
   }
   ```

3. `function half(n) { return n / 2; }`. Only the types go.
4. That someone did math with something that wasn't a number: a misspelled field, data that never arrived or a string with a comma in it. And nobody gave a warning.
