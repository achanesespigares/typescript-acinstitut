---
title: "What may be missing"
subtitle: What if it isn't there?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

A registration form says: “Guardian's phone number (if you have one)”.

Many forms come in with that space blank. They haven't been filled out wrong. But whoever is going to call has to check first whether there's a number.

## The question

How do you say “this may be missing”? And what do you do about it, without filling the program with questions?

## The idea

| On the form | In TypeScript |
|---|---|
| “If you have one” | `guardian?: string` |
| The blank space | `undefined` |
| Checking whether they wrote it | `student.guardian === undefined` |
| “If there's none, put *family*” | `student.guardian ?? "family"` |
| “If there's a form, look at the guardian” | `form?.guardian` |

## Building it

### 1 · A question mark

:::{tip} Predict
`guardian` has a `?`. We want to write it in capital letters. Will the compiler let us?
:::

```{literalinclude} ../programs/08-missing-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-missing-1.json","titulo":"A gap is a tile","etiqueta":"1 · guardian?","idea":"We follow the field `student.guardian`.","variables":["student.guardian"],
"notas":{"4":"We wrote `guardian?: string`. And the compiler sees two tiles: a string, or `undefined`."},
"traduce":"`student.guardian` may be `undefined`. And you can't ask `undefined` for anything."}
```

The question mark isn't a new type. It's a union, like the ones you already know, with the `undefined` tile added for you.

### 2 · Look first

```{literalinclude} ../programs/08-missing-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-missing-2.json","titulo":"The gap comes first","etiqueta":"2 · Asking","idea":"Ana has a guardian on file. Leo has left the space blank.","variables":["student.guardian"],
"notas":{
"4":"Is it missing?","5":"It's missing. The note goes to the family.",
"7":"If it had been missing, the function would have ended on line 5. There's a string here."},
"corre":{"1":"The `type` does nothing when the program runs.","3":"The function is defined.",
"10":"With Ana.","11":"With Leo, who has no `guardian`.",
"4":["There's a guardian: `\"Marta\"`.","There isn't: `undefined`. Nobody wrote it, and this is what comes out when you ask for it."],
"7":"It's used.","5":"The note goes to the family."}}
```

### 3 · A fallback value

Very often the answer is short: “and if there isn't one, put this instead”. That's what `??` is for.

People used to write it with `||`, and you'll still see that everywhere. They look alike. They aren't the same.

In a store, if nobody says how many units, the store assumes 10:

:::{tip} Predict
There are two calls: with `undefined` and with `0`. What does each one print?
:::

```{literalinclude} ../programs/08-missing-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-missing-3.json","titulo":"The zero again","etiqueta":"3 · || and ??","idea":"The same thing, done both ways.","empieza":"corre",
"notas":{
"2":"A number, or nothing.","3":"`withOr` is a number for sure: if it was missing, 10.","4":"And so is `withMarks`. For the compiler, both are fine."},
"corre":{"1":"The function is defined.","7":"Nobody has said how many.","8":"Someone has said **zero**.",
"2":["The data is missing.","There is data, and it's 0."],
"3":["`||` has put in the 10.","`||` has put in a 10. But there was data: it was 0."],
"4":["`??` has put in the 10 too. Here they agree.","`??` has respected the 0."],
"0":"With the zero, `||` has made up ten units."}}
```

- `||` replaces everything that counts as “no”: `undefined`, `null`, `0`, `""`, `false`.
- `??` replaces only what's **missing**: `undefined` and `null`.

If what you mean is “if it's missing”, write `??`.

### 4 · Asking along the way

`find` looks in a list. If it doesn't find anything, it returns `undefined`, and its type says so.

So there are two gaps in a row: the student may not be there and, if they are, they may not have a guardian. With `?.` you ask as you go: **if there's nothing, it stops right there** and gives `undefined`.

```{literalinclude} ../programs/08-missing-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-missing-4.json","titulo":"Step by step, without crashing","etiqueta":"4 · ?.","idea":"Eva isn't in the class.","variables":["ana","eva","one","other"],
"notas":{
"5":"It has looked for Ana. She may or may not be there.","6":"The same with Eva.",
"7":"`one` came out of `ana?.guardian`. Ana may be missing, or her guardian: there are two tiles.",
"8":"`other` has `??` with a fallback. It can't be missing anymore: it's a string."},
"corre":{
"1":"The `type` does nothing.","3":"A class with two students.",
"4":"It looks for Ana.","5":"Ana is there. Now, Eva.",
"6":"Eva isn't there: `undefined`.",
"7":"From Ana it was able to get to her guardian.",
"8":"With Eva, `?.` stopped and gave `undefined`. And `??` put in the fallback.",
"0":"Two gaps, and the program hasn't crashed."}}
```

Compare it with chapter 3. There, `grades[9]` claimed to be a number even if there was nothing. `find` is more honest: its sign warns you.

### 5 · undefined or null?

JavaScript has two ways of saying “nothing”:

| | It means | Who puts it there |
|---|---|---|
| `undefined` | “Nothing has been put here” | Almost always, the language |
| `null` | “There's nothing here, and I'm the one saying so” | A person, or a database |

`??` and `?.` treat both the same. In your own code, choose one and don't mix them. Here we use `undefined`, which is the one that turns up by itself.

::::{div}
:class: afondo
### 6 · The “trust me” sign

An exclamation point at the end, `leo.guardian!`, means “this isn't missing, for sure”. The compiler knocks the `undefined` tile down and asks no more questions.

```{literalinclude} ../programs/08-missing-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/08-missing-5.json","titulo":"A broken promise","etiqueta":"6 · In depth","idea":"Compare `guardian` in the two modes.","variables":["leo.guardian","guardian"],
"notas":{"4":"It may be missing.","5":"With the `!`, `guardian` is a string. You said so yourself.","0":"The compiler has no complaints."},
"corre":{"1":"The `type` does nothing.","3":"Leo, with no guardian.","4":"The `!` checks nothing. When the program runs, it doesn't even exist.","5":"The compiler believed there was a string here. There's `undefined`."}}
```

It's a cousin of the `as` in chapter 6: it doesn't fix anything, it just keeps the compiler quiet. If you write it, make sure it's because you know something the compiler can't know. And there's almost always a better way out: an `if` or a `??`.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| “It may be missing” | `string \| undefined` | `str \| None` | `Option<String>` |
| With a fallback | `x ?? "nobody"` | `x if x is not None else "nobody"` | `x.unwrap_or("nobody".to_string())` |
| Going on if there's something | `ana?.guardian` | `ana.guardian if ana else None` | `ana.and_then(\|a\| a.guardian)` |
| “Trust me” | `x!`: doesn't check, and fails later | `cast(str, x)`: doesn't check either | `x.unwrap()`: checks, and stops right there |
:::

## Connections

- `||` instead of `??` is the same slip as the store's in chapter 6, the one that said “We don't know” with zero units. **Zero isn't the same as nothing.** A 0 on an exam isn't the same as not showing up.
- In a database, the gap is called `NULL`, and it has its own rules.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"rust","ruta":"/en/chapters/option","texto":"Option: the box that may arrive empty."},
{"libro":"haskell","ruta":"/en/chapters/maybe-either","texto":"Maybe, and how to chain steps that can fail."},
{"libro":"sql","ruta":"/en/chapters/where","texto":"NULL, in tables: neither zero nor an empty string."}
]}
```

## What is still missing

A gap is easy: either it's there or it isn't.

Now imagine that a box arrives in the mail. It's there, that's for sure. But nothing is written on it, and you don't know who sent it. It could be a number, a string, a list or anything at all.

What type does something have when you don't know what it is?

## Exercises

1. **The greeting.** Write `greet(name?: string)`. If no name is given, have it greet “whoever you are”.

2. **Which one would you write?** Say whether you'd use `||` or `??`, and why:
   - The saved volume, or 50 if there isn't one.
   - The nickname typed into a form, or “Anonymous” if it was left empty.

3. **What does it give?** Without running it: `null ?? 5`, `0 ?? 5`, `"" || "nothing"`, `false ?? true`.

4. **The chain.** With `type Group = { leader?: { name: string; email?: string } }`, write in one line the email of the leader of `g`, or `"no email"`.

::::{div}
:class: afondo
5. **No exclamation points.** Fix the program in section 6 so that it prints `NO GUARDIAN` when there isn't one.
::::

## Answers

1. With a fallback:

   ```typescript
   function greet(name?: string): string {
     return "Hello, " + (name ?? "whoever you are");
   }
   ```

   The default value from chapter 4 works too: `name = "whoever you are"`.
2. The volume, with `??`: a 0 is “muted”, and it has to be respected. The nickname, with `||`: if it's empty, `""` arrives, and there we **do** want the fallback. `??` would leave the string empty.
3. `5`, `0`, `"nothing"` and `false`. `??` only looks at whether something is missing: `0` and `false` are there. If you paste them into the editor, TypeScript underlines them: the value on the left is written right there, so it already knows what you'll get. With a variable, it wouldn't complain.
4. `g.leader?.email ?? "no email"`.

::::{div}
:class: afondo
5. By changing the `!` to a `??`: `const guardian = leo.guardian ?? "no guardian";`.
::::
