---
title: "Variables and types"
subtitle: How does it know, if you never told it?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

There's a glass jar in the kitchen with no label. Inside, there's rice.

Nobody needs to write “rice” on it: you can see it. And from that day on, if someone is about to pour lentils into the rice jar, you tell them no.

## The question

The compiler does the same with variables. It looks at the first thing you put in, and from then on it knows what the jar is for.

What does it see, exactly? And what happens if you cover its eyes?

## The idea

| In the kitchen | In TypeScript |
|---|---|
| A jar you refill | `let` |
| A vacuum-sealed jar | `const` |
| You can see what's inside | The type is **inferred** |
| A label | `let age: number` |
| A jar painted black | `any` |

## Building it

### 1 · No need to say what you can see

:::{tip} Predict
There isn't a single type written down. What will the compiler say `firstName` is? Hint: it isn't exactly “a string”.
:::

```{literalinclude} ../programs/02-variables-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/02-variables-1.json","titulo":"Without saying anything","etiqueta":"1 · Inferring","idea":"After the colon, the type the compiler has inferred.","todo":true,
"notas":{
"1":"There's nothing yet.",
"2":"`age` was born with a 17: it's a `number`. With `let`, tomorrow it can be another number.",
"3":"`firstName` is… `\"Ana\"`. Not “a string”: **that** string. It's a constant and it isn't going to change, so the compiler knows it with total precision.",
"4":"A number plus one is a number.",
"5":"A comparison can only give yes or no: `boolean`.",
"0":"Three types, and we haven't written any."},
"corre":{"2":"17, for now.","3":"A string.","4":"She has turned 18.","5":"18 is greater than or equal to 18: `true`."}}
```

The three everyday types:

| Type | What for | Examples |
|---|---|---|
| `number` | Counting and measuring | `17`, `1.7`, `-3` |
| `string` | Text | `"Ana"`, `'Vic'` |
| `boolean` | Yes or no | `true`, `false` |

`let` or `const`? Always start with `const`. Change it to `let` only if it's really going to change. The less things move, the more the compiler knows, and the more the reader knows.

### 2 · The rice jar

```{literalinclude} ../programs/02-variables-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/02-variables-2.json","titulo":"No lentils","etiqueta":"2 · It doesn't change","idea":"`age` was born a number.","todo":true,
"notas":{"1":"`age` is born.","2":"It's a `number`, and it always will be."},
"traduce":"Numbers go there, and this is a string. The **value** can change; the **type** can't."}
```

In JavaScript you can do this, and the shock comes later, when someone adds one to the age.

If you want to stick the label on yourself, it goes with a colon: `let age: number = 17`. Here it isn't needed, because you can see it. You do need it when there's nothing to see, as in functions.

### 3 · Two and twelve

Two tickets at €12. The price came from a form, and forms **always** give strings.

:::{tip} Predict
The program compiles. What does it print?
:::

```{literalinclude} ../programs/02-variables-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/02-variables-3.json","titulo":"The type gives you the clue","etiqueta":"3 · Adding isn't always adding","idea":"There's no error at all. But look at the type of `total`.","todo":true,
"notas":{
"1":"It starts reading.",
"2":"`tickets` is the 2.",
"3":"`price` is `\"12\"`, in quotes: a string.",
"4":"`total` is a **`string`**. A total that is a string? There's the bug, in plain sight.",
"0":"Not one complaint. Sticking one string after another is allowed."},
"corre":{"2":"Two tickets.","3":"The price, as a string.","4":"It hasn't added: it has **stuck** the 2 and the 12 together.","0":"Two hundred and twelve."}}
```

With strings, `+` sticks things together. It's enough for one of the two to be a string.

The compiler doesn't warn you, because very often that's what you want: `"Hello, " + firstName`. But it does **show** you: hover over `total` and you'll see `string`.

You fix it by converting: `Number(price)`. Carefully, though:

| You write | You get |
|---|---|
| `Number("12")` | `12` |
| `Number("1.5")` | `1.5` |
| `Number("1,5")` | `NaN` |
| `Number("€12")` | `NaN` |
| `Number("")` | `0` |

The last one is the worst: an empty box counts as zero.

### 4 · The jar painted black

There's a type that means “don't ask”: **`any`**. It's good for anything, and it lets you do anything to it.

:::{tip} Predict
`toUpperCase` puts a string in capital letters. What will the compiler say if you ask that of a 17 that's inside an `any`?
:::

```{literalinclude} ../programs/02-variables-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/02-variables-4.json","titulo":"The spell checker, switched off","etiqueta":"4 · any","idea":"It compiles. And when it runs…","todo":true,
"notas":{
"1":"There's a 17 here, but the label says `any`.",
"2":"`data` is `any`: the compiler has stopped looking.",
"3":"And it's contagious. What comes out of an `any` is also `any`.",
"0":"Not one complaint. Not because it's right, but because nobody looked."},
"corre":{"1":"A 17 is stored.","2":"A number is asked for `toUpperCase`. It doesn't exist, and the program crashes."}}
```

`any` doesn't fix anything: it turns the light off. Sometimes you run into it without having written it, for example when you read data from outside. In chapter 9 you'll see what to use instead.

::::{div}
:class: afondo
### 5 · JavaScript's numbers

There isn't one type for integers and another for decimals. Everything is a `number`, a 64-bit floating-point number. That brings three surprises:

| You write | You get | Why |
|---|---|---|
| `7 / 2` | `3.5` | The division doesn't stop at the whole number |
| `0.1 + 0.2` | `0.30000000000000004` | In binary, 0.1 isn't exact |
| `9007199254740992 + 1` | `9007199254740992` | From there on, not every integer fits anymore |

For integer division, `Math.trunc(7 / 2)`, which gives 3. For the remainder, `%`: `7 % 2` gives 1.

And with money, a time-honored habit: count in cents, which are whole numbers.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| It can change | `let age = 17` | `age = 17` | `let mut age = 17;` |
| It can't change | `const age = 17` | There's no way to make sure | `let age = 17;` |
| Storing a string later | Doesn't compile | You can | Doesn't compile |
| `2 + "12"` | `"212"` | Error | Doesn't compile |
:::

## Connections

- In math you also say it first: “let *n* be an integer”. From there on, everything that follows counts on it.
- To put strings and data together there's something handier than `+`: backticks. `` `${firstName} is ${age}` `` slots the values into place.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/en/chapters/variables-assignment","texto":"In Python, a variable is a name stuck onto a piece of data."},
{"libro":"rust","ruta":"/en/chapters/variables","texto":"Here the normal thing is not to change, and you have to ask permission."},
{"libro":"mojo","ruta":"/en/chapters/variables","texto":"The same inference, and you also see how much room each piece of data takes up."}
]}
```

## What is still missing

`firstName`, `age`, `adult`: three loose variables about the same person. With two people there would be six. With a whole class, a mess.

Things that belong together should be stored together.

## Exercises

1. **What did it infer?** Say the type of each one: `let a = 3.5`, `let b = "3.5"`, `let c = 3 > 5` and `const d = 10`.

2. **Two and twelve, done right.** Fix the program in section 3 so that `total` is the sum, 14. What type will `total` have now?

3. **Does it compile?** With `let x = 5;` and `const y = 1;`:
   - `x = 5.5`
   - `x = "5"`
   - `y = 2`

4. **Forms.** Someone leaves the “price” field empty and you do `Number(price)`. What do you get? Why is it dangerous?

::::{div}
:class: afondo
5. **The same city.** `let city = "Vic"` has type `string`, and `const city = "Vic"` has type `"Vic"`. Why isn't it the same?
::::

## Answers

1. `number`, `string`, `boolean` and `10`. The last one is a constant: the compiler even knows the value.
2. `const total = tickets + Number(price);`. Now `total` is a `number`, and its value is 14.
3. The first one does: 5.5 is also a `number`. The second one doesn't: it's a string. Neither does the third: `Cannot assign to 'y' because it is a constant`.
4. You get `0`. It's dangerous because nobody notices: you give the product away and no one sees an error. With a `NaN`, at least, it would show.

::::{div}
:class: afondo
5. Because with `let` it can change tomorrow to `"Olot"`, and the compiler can only promise that it will be **a string**. With `const` it will never change, so it promises more.
::::
