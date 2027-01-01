---
title: "Tests"
subtitle: How do I know it still works?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

There's a smoke detector at home. It does nothing all year long.

How do you know it works? It isn't enough for it to be quiet: it's also quiet when it has no batteries. You hold some smoke up to it and see whether it **beeps**.

## The question

The compiler checks that the pieces fit. It doesn't check that they do what you wanted.

Who looks at that? And every time you change something?

## The idea

| With the detector | With the program |
|---|---|
| Holding up some smoke | Calling the function with a value |
| It has to beep | **This** has to come out |
| It beeps | The test fails: something is wrong |
| It's quiet | The test passes |
| Checking that it has batteries | Breaking the program on purpose |

A test is a small program that calls yours and looks at whether it answers what it should.

## Building it

### 1 · The first test

Node comes with everything you need. If the program is `readGrade.ts`, the tests go in `readGrade.test.ts`, next to it:

```{literalinclude} ../programs/20-testing/readGrade.test.ts
:language: typescript
```

Each one has a name that reads like a sentence, and an `assert.equal(what comes out, what should have come out)`.

You run them all at once:

```text
$ node --test
✔ understands the comma
✔ zero is a grade
✔ an empty box is not a zero
✔ a word is not a grade
✔ more than 10 is not allowed
```

A few milliseconds. Faster than testing a single one by hand.

### 2 · Does it have batteries?

All green. Does that mean it's right? Or maybe the tests don't look at anything.

Let's hold up some smoke. We're going to **break** `readGrade` in five ways, and see whether anyone notices.

:::{tip} Predict
Turn on “Prediction”. In each version, say which test is going to fail. Then try “With a single test”.
:::

```{anywidget} ../widgets/pruebas.mjs
{"archivo":"datos/pruebas/20-testing.json","titulo":"Breaking it on purpose","etiqueta":"2 · Five faults","idea":"At each step, a different fault. The results are Node's.",
"notas":["The good function. It passes all five.",
"It no longer changes the comma to a point. `Number(\"7,5\")` gives `NaN`.",
"A `>=` that is now a `>`. Just one character, and zero is no longer a grade.",
"Without looking at whether it's empty. `Number(\"  \")` gives 0: someone who never showed up gets a zero.",
"No upper limit. An 11 walks right in.",
"Without looking at anything. Two fail at once, and between the two they tell you what's going on."],
"solo":["The good function, with the test that almost everyone writes first.",
"This one does catch it. The comma is exactly what the test was looking at.",
"It slipped through. With `7,5` it works perfectly.",
"This one slipped through too.",
"And this one.",
"And this one. Four faults out of five, and all green."]}
```

With a single test, four faults go unnoticed. It doesn't matter how many tests you have: what matters is **which faults they would catch**.

It's a very healthy habit. When you write a test, break the program for a moment and see that it turns red. A test you've never seen fail is a detector with no batteries.

### 3 · Where to look

Bugs live at the edges. For a grade from 0 to 10:

| Look at | For example |
|---|---|
| A normal one | `7,5` |
| Both edges | `0` and `10` |
| Just on the other side | `-1` and `11` |
| Nothing | `""`, an empty list |
| What doesn't belong | `ten` |

And one more, the best of all: **every bug you find**. Before you fix it, write the test that shows it. You'll see the red, you'll fix it, and it won't come back.

### 4 · With things that take time

If the function is `async`, so is the test:

```typescript
test("gets Ana's grade", async () => {
  assert.equal(await request("Ana", 10), 9);
});

test("if Leo doesn't answer, it fails", async () => {
  await assert.rejects(request("Leo", 10));
});
```

It's the same with `await` as in chapter 16. If you forget it in the second one, the test ends before it knows whether it failed.

To compare objects or lists, `assert.deepEqual`. With `equal`, two identical cards are two different cards: we saw it in chapter 3.

### 5 · What's easy to test

Testing `readGrade` was easy. A string goes in and a number comes out, with no buttons or servers.

Testing the page in the previous chapter is harder: you have to open a browser and click. There are tools for that, like Playwright. They're slower and more fragile.

So it's a good idea for the hard part to be **small**:

- The calculations and the decisions, in functions that don't touch the page. For those, plenty of tests.
- The page, as simple as possible: it takes the event, calls the function and draws.

That's why we were dividing things up into drawers. A program that's hard to test is usually a program that's badly divided up.

::::{div}
:class: afondo
### 6 · Testing the types

Types can be wrong too. If `readGrade` returned `any`, everything would compile and nothing would be protected.

You can demand that something **doesn't compile**:

```typescript
// @ts-expect-error · a grade may be missing, and you have to check first
const double: number = readGrade("7") * 2;
```

If the line below has an error, the compiler keeps quiet. If one day it **stops** having one, it complains: `Unused '@ts-expect-error' directive`.

That's how the “doesn't compile” statements in this book are checked.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| Comes with | Node: `node:test` | `unittest` | The language itself |
| Widely used | Vitest, Jest | `pytest` | `cargo test` |
| A test | `test("…", () => { … })` | `def test_…():` | `#[test] fn …()` |
| Comparing | `assert.equal(a, b)` | `assert a == b` | `assert_eq!(a, b)` |
:::

## Connections

- One example doesn't prove a theorem, but **one counterexample knocks it down**. Tests don't prove that the program is right. They look for the counterexample.
- Breaking things on purpose has a name: *mutation testing*. There are tools that make hundreds of faults by themselves.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"haskell","ruta":"/en/chapters/quickcheck","texto":"Tests that make up the data themselves."},
{"libro":"python","ruta":"/en/chapters/testing-and-debugging","texto":"Testing and debugging, in Python."},
{"libro":"go","ruta":"/en/chapters/testing","texto":"Tests in Go, which come with the language."}
]}
```

## What is still missing

Now you have two guards: the compiler, which looks at whether the pieces fit, and the tests, which look at whether they do what they should.

But you can ask the compiler to look harder. Or less hard. It has switches, and hardly anyone has ever touched them.

## Exercises

1. **The edges.** What would you test in a function that says whether someone can vote, based on their age?

2. **The sixth fault.** Change `n <= 10` to `n < 10`. Do the five tests catch it? What's missing?

3. **What does this test?** It always passes. Why is it no use?

   ```typescript
   test("the average works", () => {
     const m = average([]);
     assert.equal(m, m);
   });
   ```

4. **Red first.** Someone asks: with `"7.5 "`, with a space at the end, does it work? Write the test, and give your answer without looking.

5. **Write three.** For `first<T>(list: T[]): T | undefined`, from chapter 10.

## Answers

1. 17, 18 and 19, which are around the edge. Then 0, and something that doesn't belong, like −3.
2. No: all five are still green. The other edge is missing: `assert.equal(readGrade("10"), 10)`. It's the test we'd left out, and the fault uncovered it.
3. It compares `m` with itself. Whatever `average` says, it's always equal. In fact, `average([])` gives `NaN`, and the test doesn't even notice: it's a detector with no batteries.
4. It works. `Number("7.5 ")` strips the spaces at both ends. Even though it already works, the test stays: someone asked, and it could break tomorrow.

   ```typescript
   test("a space at the end does no harm", () => {
     assert.equal(readGrade("7.5 "), 7.5);
   });
   ```

5. A normal one, one with a single element and the empty one:

   ```typescript
   test("gives the first one", () => { assert.equal(first(["Ana", "Leo"]), "Ana"); });
   test("with just one, that one", () => { assert.equal(first([7]), 7); });
   test("with an empty list, nothing", () => { assert.equal(first([]), undefined); });
   ```
