---
title: "Unions"
subtitle: This one or that one?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

A store has T-shirts in three sizes: S, M and L. Someone asks for an XL.

The clerk doesn't ring it up and hope for the best. They say: “We don't have that one”.

## The question

Until now, a label said “a string goes here”. Any string: `"M"`, `"XL"`, `"hello"`.

Can you say “**one of these three** goes here, and nothing else”?

## The idea

The word is “or”, and it's written with a bar:

| You want to say | You write |
|---|---|
| One of these three sizes | `"S" \| "M" \| "L"` |
| A number or nothing | `number \| undefined` |
| A string or a list of strings | `string \| string[]` |

That's called a **union**. Each possibility is a tile on the table.

## Building it

### 1 · Three sizes

One particular string, like `"S"`, can also be a type. And with `type` we give the set a name, so we don't have to repeat it.

```{literalinclude} ../programs/05-unions-1.ts
:language: typescript
```

:::{tip} Predict
On line 7, which sizes can still arrive?
:::

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-unions-1.json","titulo":"Three tiles","etiqueta":"1 · A closed list","idea":"Each tile is a possible size. Compare what it could be with what it is.",
"notas":{
"4":"It can be any of the three. No others.",
"5":"You only get in here with the `\"L\"`.",
"7":"The `\"L\"` already left through line 5. Two remain."},
"corre":{
"1":"A `type` is only for the compiler. When the program runs, it does nothing.","3":"Here the function is only defined.",
"10":"First call, with the `\"M\"`.","11":"Second one, with the `\"L\"`.",
"4":["The `\"M\"` has arrived. Is it the L? No.","The `\"L\"` has arrived. Is it the L? Yes: it goes in."],
"5":"The L costs 12.","7":"The others, 10."}}
```

Tiles fell when we asked. Hold on to that: it's the whole of the next chapter.

And one more advantage, an everyday one. When you type `price("`, the editor offers you the three sizes. You don't have to remember them.

### 2 · The one that doesn't exist

:::{tip} Predict
We ask for an XL. If the program ever got to run, how much would it charge?
:::

```{literalinclude} ../programs/05-unions-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-unions-2.json","titulo":"We don't have that one","etiqueta":"2 · Off the list","idea":"First, what the compiler says. Then, “The program runs”: what would have happened without it.","todo":true,"conError":true,
"notas":{"1":"The three sizes there are.","3":"The function asks for one of those three.","4":"Inside, three tiles.","5":"The L.","7":"The S or the M.","10":"Someone asks for an `\"XL\"`. Is it on the list?"},
"traduce":"`\"XL\"` isn't any of the sizes. You can't pass it here.",
"corre":{"1":"When the program runs, the `type` does nothing.","3":"The function is defined.","10":"Someone asks for an `\"XL\"`. Nobody stops them.",
"4":"Look at the tiles: it's **none** of the three. Is it the L? No.",
"7":"Since it isn't the L, it goes out this way.","0":"It has charged €10 for a T-shirt that doesn't exist."}}
```

Without the compiler, the program doesn't fail: it charges. The bugs that make no noise are the worst ones.

### 3 · A number or nothing

In the previous chapter, `position` looked for a name in a list and promised a number. But if the name wasn't there, it had no number to give.

Now we know how to write that promise:

```{literalinclude} ../programs/05-unions-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-unions-3.json","titulo":"It may not be there","etiqueta":"3 · number | undefined","idea":"We only follow `where`, which stores the answer.","variables":["where"],"todo":true,
"notas":{
"1":"The sign says so: a number, or `undefined`.","2":"It goes through the list, one name at a time.","3":"Is it this one?","4":"A number: promise kept.","7":"`undefined`: promise kept too.",
"10":"It asks for Leo.",
"11":"`where` can be either of the two. Whoever calls is **forced** to think about “it isn't there”.",
"12":"The question has been asked: it's a number, and you can add 1 to it.",
"0":"Outside the `if`, there are two again."},
"corre":{
"1":"The function is defined.","10":"It looks for Leo.","2":"It starts at the beginning of the list.",
"3":["Is `\"Ana\"` Leo? No.","Is `\"Leo\"` Leo? Yes."],"4":"It's in position 1, counting from 0.",
"11":"`where` is 1. It isn't `undefined`: it goes in.","12":"1 is added, to count the way people do.","0":"Leo is second."}}
```

Notice the question: `where !== undefined`. If it were `if (where)`, with Ana it wouldn't print anything. Ana is in position **0**, and 0 counts as “no”. We'll take a careful look at that in the next chapter.

### 4 · What they have in common

With a union, unless you ask, you're only allowed to do what **all** the tiles know how to do.

A string has `length`. So does a list.

:::{tip} Predict
This compiles. But does `"Ana"` give the same as `["Ana"]`?
:::

```{literalinclude} ../programs/05-unions-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-unions-4.json","titulo":"The same word","etiqueta":"4 · What they share","idea":"Both tiles have `length`. It doesn't mean the same thing in each one.",
"notas":{"2":"A string or a list: both have `length`. No need to ask."},
"corre":{"1":"The function is defined.","5":"With a string.","6":"With a list of just one string.",
"2":["In a string, `length` counts the **letters**: 3.","In a list, `length` counts the **elements**: 1."]}}
```

The compiler accepts it because both of them have that piece. Whether it means the same thing is up to you.

With `x.toUpperCase()` it wouldn't have allowed it: lists don't know how to do that.

::::{div}
:class: afondo
### 5 · The size that turns into any string

This looks like it has to work. And it doesn't compile:

```{literalinclude} ../programs/05-unions-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/05-unions-5.json","titulo":"What type does order have?","etiqueta":"5 · In depth","idea":"The answer is in the type of `order`.","variables":["order"],
"notas":{"8":"It says `size: string`. It doesn't say `\"M\"`."},
"traduce":"You can't pass just any string where a size is asked for."}
```

The fields of an object can be changed. On the next line you could write `order.size = "hello"`. That's why the compiler writes down `string`, and not `"M"`.

With a constant on its own, `const size = "M"`, it does write down `"M"`: that one won't change anymore.

Two ways to fix it:

- Say what it is: `const order: { size: Size } = { size: "M" };`
- Say that nobody is going to touch it: `const order = { size: "M" } as const;`

The first one is usually better. If you get the size wrong, the error shows up right there, and not three lines further down.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| A closed list | `"S" \| "M" \| "L"` | `Literal["S", "M", "L"]` | `enum Size { S, M, L }` |
| A number or nothing | `number \| undefined` | `int \| None` | `Option<usize>` |
| Who keeps watch? | `tsc`, beforehand | `mypy` or `pyright`, if you install them | The compiler, beforehand |
| Does it exist when the program runs? | No: it's an ordinary string | No: it's an ordinary string | Yes, it's a value of its own |
:::

## Connections

- In math it's the union of sets, A ∪ B. A type is a set of values, and `"S" | "M" | "L"` has exactly three.
- That's why, unless you ask, you can only use what they have in common: it's what's true of **all** the elements.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/en/chapters/enums","texto":"The closed list, with a name of its own."},
{"libro":"haskell","ruta":"/en/chapters/maybe-either","texto":"“A value or nothing”, with Maybe."},
{"libro":"c","ruta":"/en/chapters/struct","texto":"C has a union too, but it's something else: sharing the same piece of memory."}
]}
```

## What is still missing

`howLong` worked without asking by sheer luck: both tiles had `length`.

`number | string` has very little in common. A string is put in capital letters, a number is rounded, and almost nothing works for both.

You have to know which one it is. You have to ask.

## Exercises

1. **The traffic light.** Write the type `Light`, with the three colors. Write `canGo(light: Light): boolean`.

2. **Does it compile?** Say which of these lines the compiler accepts:

   ```typescript
   type Die = 1 | 2 | 3 | 4 | 5 | 6;
   const a: Die = 6;
   const b: Die = 7;
   const c: number = a;
   const d: Die = c;
   ```

3. **The missing grade.** Write `grade(grades: number[], n: number)`, which returns grade number `n`, or `undefined` if there aren't that many. What does the sign say?

4. **Without asking.** With `x: string | string[]`, which of these does it let you do without any `if`? `x.length`, `x.push("a")`, `x.includes("a")`, `x.toUpperCase()`.

::::{div}
:class: afondo
5. **The fix.** Write the program in section 5 both ways. With `as const`, what happens if you do `order.size = "S"` afterwards?
::::

## Answers

1. The type, and the function:

   ```typescript
   type Light = "red" | "yellow" | "green";

   function canGo(light: Light): boolean {
     return light === "green";
   }
   ```

2. `a` and `c`, yes. `b`, no: 7 isn't on the list. `d`, no as well: `c` could be any number, even if today it happens to be 6. A die roll is a number; a number isn't always a die roll.
3. The sign says `number | undefined`:

   ```typescript
   function grade(grades: number[], n: number): number | undefined {
     if (n < 0 || n >= grades.length) {
       return undefined;
     }
     return grades[n];
   }
   ```

4. `length` and `includes`, which both of them have. `push` belongs only to lists, and `toUpperCase`, only to strings. And be careful with `includes`: in a string it looks for a **piece**, and in a list, for a whole element.

::::{div}
:class: afondo
5. With `const order: { size: Size } = { size: "M" }` or with `as const`, `price(order.size)` gives 10. With `as const`, changing it afterwards doesn't compile: `Cannot assign to 'size' because it is a read-only property.` With the first one, you can put in `"S"`, because it's a size.
::::
