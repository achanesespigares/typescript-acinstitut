---
title: "Data from outside: the boundary"
subtitle: And who checks what comes in?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

At an airport they ask for your passport **once**, at the border. After that, inside, nobody asks for it again in every store.

It works because there is a border, and because nobody gets in any other way.

## The question

While running there are no types left. And data from outside comes in however it comes in.

Where do you check it? And how does the compiler find out that it's been checked?

## The idea

| At the airport | In the program |
|---|---|
| Whoever arrives from outside | `unknown` |
| Passport control | A function that **really looks** |
| Passport in order | `Order`, with its type |
| You don't get through | A message that says why |
| Once inside, nobody asks for it | The rest of the program trusts it |

What counts as “outside”? Everything your program didn't write: forms, files, `JSON.parse`, what a server answers, what you saved in the browser yesterday.

## Building it

### 1 · Taking it on trust

An order comes in as text. Someone has written the units in quotes.

:::{tip} Predict
One loaf more than they ask for: `units + 1`. What type does `total` have, and what is its value?
:::

```{literalinclude} ../programs/15-boundary-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/15-boundary-1.json","titulo":"It says one thing and there's another","etiqueta":"1 · as Order","idea":"Look at `total` in the two modes.","variables":["order","total"],"todo":true,
"notas":{"1":"This is what an order should look like.","3":"Some text that came from outside.","4":"`as Order`: “trust me”.","5":"And it does. As far as it's concerned, `order.units` is a number.","6":"A number plus one: `total` is a `number`. Not one complaint.","0":"All in order… on paper."},
"corre":{"1":"The `type` does nothing.","3":"The text.","4":"It's turned into an object. Nobody looks at whether it's an order.","5":"Look at the quotes: `units` is `\"2\"`, a string.","6":"`total` is `\"21\"`. The type said `number`.","0":"Twenty-one loaves, instead of three."}}
```

### 2 · Passport control

The control function does two things. It really looks, while running. And its sign tells the compiler what a “yes” means:

`x is Order` is read “if I return `true`, it's because x **is an Order**”.

```{literalinclude} ../programs/15-boundary-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/15-boundary-2.json","titulo":"With its passport in order","etiqueta":"2 · x is Order","idea":"The second order has its units in quotes.","variables":["data"],
"notas":{"11":"Just arrived: `unknown`. It isn't allowed to do anything.","12":"It got through the control. Here it's an `Order`, and you can use it.","14":"It didn't get through. It's still an unknown."},
"corre":{"1":"The `type` does nothing.","3":"The control is learned.","9":"`handle` is learned.","17":"The first order.","18":"The second one.","10":["The text is read.","The text is read."],
"11":["`units` is 2. Let's see what the control says.","`units` is `\"2\"`, in quotes."],
"4":["Is it an object? Does it have a `product`, and is it a string? Does it have `units`, and is it a number? Yes to everything.","Yes to everything… except the last one. It's a string."],
"12":"In. 2 plus 1 is 3.","14":"Out."}}
```

Look at `const data: unknown`. That's half the trick. `JSON.parse` returns `any`, which slips in anywhere. With `unknown` there's no way to skip the control: without going through it, the program doesn't compile.

### 3 · Saying why

A plain “no” isn't much help. It's more useful to ask about one thing at a time and answer which one failed.

```{literalinclude} ../programs/15-boundary-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/15-boundary-3.json","titulo":"Every question teaches something","etiqueta":"3 · Step by step","idea":"Four pieces of data. See which question each one falls at.","variables":["data"],
"notas":{"4":"Nothing is known.","5":"It isn't even an object.","7":"It's an `object`. That's a start.","8":"Either it has no `product`, or it isn't a string.","10":"Now it knows that it has a `product` field.","11":"Something is wrong with `units`.","13":"It has both fields, and what's in each one has been checked."},
"corre":{"1":"The `type` does nothing.","3":"The function is learned.","16":"First, a 7.","17":"An order with no product.","18":"One with quotes.","19":"And a good one, with an extra field: `password`.",
"4":["Is it an object? No.","Is it an object? Yes.","Is it an object? Yes.","Is it an object? Yes."],"5":"Out, and we know why.",
"7":["Does it have a product? No.","Does it have a product? Yes.","Does it have a product? Yes."],"8":"Out.",
"10":["Are the units a number? No.","Are the units a number? Yes."],"11":"Out.",
"13":"A **new** order is made, only with what has been checked. The `password` stays at the door."}}
```

Line 13 doesn't return `data`: it copies the two fields. That way nothing extra gets in. Remember the email that stayed inside, in chapter 11? This is how you really leave it out.

### 4 · Just once, at the door

The control goes **at the entrance**, and nowhere else:

```text
   outside               │   inside
   ──────────────────────┼──────────────────────────────
   text, unknown   ──▶ read() ──▶  Order ──▶ total(), invoice(), notify()…
                         │         (they don't ask anything anymore)
```

If you find yourself checking the same thing in five functions, there's a boundary missing.

### 5 · Everyday boundaries

| Where it comes from | What you're given | Watch out for |
|---|---|---|
| `JSON.parse(text)` | `any` | It can fail: put it inside a `try` |
| A server: `await response.json()` | `any` | Look at `response.ok` first |
| A form | Always a string | `Number("")` gives 0, and `Number("two")` gives `NaN` |
| What was saved in the browser | `string \| null` | An old version of your program saved it |

As for the `any`s, put `: unknown` on them as soon as you receive them.

::::{div}
:class: afondo
### 6 · A control that lies

The compiler believes what the sign says. It **doesn't check** that the function looks properly:

```{literalinclude} ../programs/15-boundary-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/15-boundary-4.json","titulo":"The guard is asleep","etiqueta":"6 · In depth","idea":"The control only looks at whether it isn't `null`.","variables":["data"],
"notas":{"8":"An unknown.","9":"The control said yes, and the compiler believes it: `Order`."},
"corre":{"1":"The `type` does nothing.","3":"The control is learned.","7":"A 7 arrives.","8":"Is it an order?","4":"7 isn't `null`. It gets through.","9":"A 7 has no `product`."}}
```

It's the most delicate part of the whole program. It deserves its own tests, and we'll write them in part V.

### 7 · Let someone else write it

With two fields you do it by hand. With thirty, you don't. There are libraries for this, and the most widely used is **Zod**. You describe the shape **once**, with code that exists while running, and the type comes from there:

```typescript
import { z } from "zod";

const Order = z.object({ product: z.string(), units: z.number() });
type Order = z.infer<typeof Order>;

const r = Order.safeParse(JSON.parse('{ "product": "bread", "units": "2" }'));
if (r.success) {
  console.log(r.data.units + 1);
} else {
  console.log(r.error.issues[0].path, r.error.issues[0].message);
}
```

It answers that in `units` it expected a number and got a string. And `z.infer` has no secrets for you anymore: it's a type that gets worked out, like the ones in part III.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| What comes in | `unknown` | A `dict` with whatever | Some text |
| By hand | `x is Order` | `isinstance`, field by field | `match` |
| With a library | Zod | Pydantic | Serde |
| If you skip it | It fails far away, or doesn't fail | It fails far away, or doesn't fail | Doesn't compile: you have to convert it |
:::

## Connections

- It's the domain of a function. With √x, first you check whether x ≥ 0, and then you do the math without thinking about it again.
- There's a motto for this: *parse, don't validate*. Don't just look at whether it's right: **turn it** into something that can't be wrong anymore.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"sql","ruta":"/capitulos/restricciones","texto":"The boundary of a database: what the table won't let in."},
{"libro":"python","ruta":"/en/chapters/files","texto":"Reading a file, where there can be anything."},
{"libro":"haskell","ruta":"/capitulos/io","texto":"A language whose types keep the inside and the outside apart."}
]}
```

## What is still missing

We said “what a server answers” as if it were already there.

But a server takes time. One second, three, or it never answers. What does the program do in the meantime? Does it stand there watching?

## Exercises

1. **Inside or outside?** Say which of these need a control: the result of one of your own functions, what someone types into a box, a constant in your program, a file your program saved yesterday.

2. **A point.** Write `isPoint(x: unknown): x is { x: number; y: number }`.

3. **A list.** Write `isListOfStrings(x: unknown): x is string[]`. Hint: lists have `every`.

4. **The grade in the box.** Write `readGrade(text: string): number | undefined`. It has to be a number between 0 and 10. What do you do with an empty box?

::::{div}
:class: afondo
5. **A list of orders.** With the `isOrder` in section 2, write `isListOfOrders`.
::::

## Answers

1. The second and the fourth. Yesterday's file is from outside too: someone may have touched it, or it may be from an earlier version.
2. With the usual questions:

   ```typescript
   function isPoint(x: unknown): x is { x: number; y: number } {
     return typeof x === "object" && x !== null
       && "x" in x && typeof x.x === "number"
       && "y" in x && typeof x.y === "number";
   }
   ```

3. First, that it's a list. Then, all its elements:

   ```typescript
   function isListOfStrings(x: unknown): x is string[] {
     return Array.isArray(x) && x.every((t) => typeof t === "string");
   }
   ```

4. The empty one has to be looked at separately, because `Number("")` gives 0, and a zero isn't the same as nothing. The `replace` is for grades written the European way, with a comma:

   ```typescript
   function readGrade(text: string): number | undefined {
     if (text.trim() === "") {
       return undefined;
     }
     const n = Number(text.replace(",", "."));
     return n >= 0 && n <= 10 ? n : undefined;
   }
   ```

   With `"ten"`, `n` is `NaN`. Comparing it with anything gives `false`, so `undefined` comes out as well.

::::{div}
:class: afondo
5. One control that uses another: `return Array.isArray(x) && x.every(isOrder);`, with the sign `x is Order[]`.
::::
