---
title: "Objects and lists"
subtitle: What does the card have to include?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

On the first day of class, every student fills out a card: name, grade level, phone number. All the cards are the same; what changes is what gets written on them.

If the phone number is missing, the school office gives the card back to you. Nobody has to make a call and discover the gap a month later.

## The question

A program is full of cards: students, products, messages. How do we say what each one has to include? And who plays the part of the office?

## The idea

| In the school office | In TypeScript |
|---|---|
| The blank card | `type Student = { … }` |
| A card that's been filled out | An **object** |
| A blank to fill in | A field, with its type |
| The folder with all of them | A **list**: `Student[]` |
| The office | The compiler |

## Building it

### 1 · The blank card

```{literalinclude} ../programs/03-objects-1.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objects-1.json","titulo":"A card, filled out","etiqueta":"1 · type","idea":"`Student` is a type we made up ourselves.","todo":true,
"notas":{
"1":"No student is created here. It only says **what they are like**.",
"3":"A card is filled out and checked against the blank one.",
"4":"`ana` is a `Student`: it has `name` and `grade`, and nothing else.",
"5":"You can change what's **inside** even if it's `const`. What you can't do is swap `ana` for another card.",
"0":"All in order."},
"corre":{"1":"Types don't run: they are erased.","3":"The card is born.","4":"A 9.","5":"Now, a 10."}}
```

You get into the card with a dot: `ana.grade`. If you type `ana.` in the editor and wait, it shows you the fields there are. For a lot of people, that alone makes it worthwhile.

### 2 · The office

```{literalinclude} ../programs/03-objects-2.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objects-2.json","titulo":"The grade is missing","etiqueta":"2 · What's missing","idea":"The blank card asks for two things.","todo":true,
"notas":{"1":"The blank card: `name` and `grade`.","3":"A new card. Does it have everything it needs?"},
"traduce":"`leo` is missing `grade`, and the `Student` type asks for it."}
```

It also points out what shouldn't be there and what is misspelled:

| You write | It tells you |
|---|---|
| `{ name: "Eva", grade: 7, group: "2B" }` | That `group` doesn't exist in `Student` |
| `{ name: "Pol", grrade: 7 }` | That `grrade` doesn't exist. Did you mean `grade`? |

And if there's something that **may** be missing? You add a question mark:

```typescript
type Student = { name: string; grade: number; guardian?: string };
```

Now it can be left blank. In return, before using `ana.guardian` you'll have to ask whether it's there. That's chapter 8.

### 3 · A list, and a white lie

`number[]` is read “list of numbers”. `push` adds one at the end, and the first one is number **0**.

:::{tip} Predict
There are four grades. What type will the compiler say `grades[9]` has? And what will really be there?
:::

```{literalinclude} ../programs/03-objects-3.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objects-3.json","titulo":"The tenth out of four","etiqueta":"3 · Lists","idea":"Compare `tenth` in the two modes.","todo":true,
"notas":{
"1":"Three numbers in square brackets.",
"2":"It's a list of numbers: `number[]`. A `push(\"8\")`, in quotes, wouldn't compile.",
"3":"It's still `number[]`. The compiler doesn't keep count of how many there are.",
"4":"What comes out of a list of numbers is a number.",
"5":"So is `tenth`: `number`. And here the compiler **is wrong**.",
"0":"It hasn't seen anything odd."},
"corre":{"2":"Three grades.","3":"Now there are four.","4":"Position 0 is the first one: 9.","5":"There's nothing at position 9: `undefined`.","0":"The type said `number`, and there was nothing."}}
```

It's a small lie, told on purpose. If it were suspicious, you'd have to ask every time you take something out of a list, even when it's obviously there.

So this part is up to you: before you trust a position, look at `grades.length`. Or better, go through the whole list, and then you'll never run off the end.

### 4 · A folder of cards

The two ideas together: a list of students. (Grades in this book go from zero to ten, as in Spain, and five is a passing grade.)

```{literalinclude} ../programs/03-objects-4.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objects-4.json","titulo":"One at a time","etiqueta":"4 · Going through a list","idea":"`for (const student of students)` takes the cards out of the folder, one at a time.","todo":true,
"notas":{
"1":"The same blank card as always.",
"3":"Every card in the list is checked.",
"7":"`students` is `Student[]`: a list of students.",
"8":"If the list is made of students, each `student` is a `Student`. We didn't say that either.",
"9":"And that's how it knows there's a `name`.",
"0":"`student` belonged to the loop, and it's gone along with it."},
"corre":{"1":"Types are erased.","3":"Two cards.","7":"It starts going through them.","8":["Ana has a 9. The condition is false: skip it.","Leo has a 4. The condition is true: in we go."],"9":"Time to review with Leo."}}
```

::::{div}
:class: afondo
### 5 · Two names for the same card

:::{tip} Predict
We change the grade of `other`. Will `ana`'s change? And `copy`'s?
:::

```{literalinclude} ../programs/03-objects-5.ts
:language: typescript
```

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/03-objects-5.json","titulo":"The same one, or one just like it","etiqueta":"5 · In depth","idea":"Here what matters is what happens when it runs.","todo":true,"empieza":"corre",
"notas":{"1":"The blank card.","3":"A card.","4":"`ana` is a `Student`.","5":"So is `other`. Whether they're the same one or two alike, the type **doesn't say**.","6":"`copy` has the same fields. The compiler shows its shape, and it works as a `Student`.","7":"As far as the compiler is concerned, nothing special has happened.","0":"Types don't tell you who shares what."},
"corre":{"1":"Types are erased.","3":"Ana's card is born.","4":"`other` isn't a new card: it's another name for the same one.","5":"`{ ...ana }` creates a new card and copies the fields.","6":"The grade of `other` is changed.","7":"And `ana`'s has changed, because it's the same one. `copy` keeps its 9."}}
```

With objects and lists, `=` doesn't copy. It's where many strange bugs come from, and here the compiler can't help you.

`{ ...ana }` copies **only the first level**. If there were another list inside, that one would still be shared.

And when a card has no names left, JavaScript throws it away on its own. You don't have to give the memory back: the **garbage collector** takes care of that.

### 6 · Pairs

Sometimes you want a fixed number of things, each with its own type. It's called a **tuple**:

```typescript
const pair: [string, number] = ["Ana", 9];
```

`pair[0]` is a `string`, `pair[1]` is a `number`, and that's all there is. If you have the choice, an object is easier to understand: `pair.grade` says more than `pair[1]`.
::::

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Python | Rust |
|---|---|---|---|
| The blank card | `type Student = { … }` | `@dataclass` | `struct Student { … }` |
| A list of cards | `Student[]` | `list[Student]` | `Vec<Student>` |
| Asking for a position that doesn't exist | `undefined`, without a warning | Error when it runs | It stops when it runs |
| `other = ana` | The same object | The same object | You hand it over: `ana` is no longer valid |
:::

## Connections

- For TypeScript, two types with the same fields are the same one, whatever they're called. It looks at **the shape**, not the name.
- A database table is exactly this: columns with their type and one row per card.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"sql","ruta":"/en/chapters/constraints","texto":"The office of a database: if something is missing, it doesn't get in."},
{"libro":"rust","ruta":"/en/chapters/structs","texto":"The same card, with a single owner."},
{"libro":"mojo","ruta":"/en/chapters/lists","texto":"How a list grows on the inside."}
]}
```

## What is still missing

Now our data is stored properly. But to find out who failed we wrote a loop, and for the average we'd write another, and for the top grades, another.

If something is going to be done many times, it deserves a name.

## Exercises

1. **A card for a book.** Write the type `Book`, with a title, a number of pages and whether you've read it or not.

2. **Pages read.** With a list `books: Book[]`, add up the pages of the ones you've read.

3. **What's wrong?** Find the lines with a mistake:

   ```typescript
   const grades = [9, 4];
   grades.push("8");
   const eva: Student = { name: "Eva", grade: "7" };
   ```

4. **The tenth, carefully.** Change the program in section 3 so that, if there's no tenth grade, it prints “There's no tenth grade”.

::::{div}
:class: afondo
5. **Stricter.** The compiler has an option, `--noUncheckedIndexedAccess`, that makes it stop trusting lists. What type will `grades[9]` have then? What do you gain and what do you lose?

6. **One or two.** What does it print?

   ```typescript
   const p = { x: 1, y: 2 };
   const q = p;
   q.x = 7;
   const r = { ...p, y: 0 };
   console.log(p.x, r);
   ```
::::

## Answers

1. `type Book = { title: string; pages: number; read: boolean };`
2. A running total and a loop:

   ```typescript
   let pages = 0;
   for (const book of books) {
     if (book.read) {
       pages += book.pages;
     }
   }
   ```

3. `"8"` and `"7"` are in quotes: they're strings, and in both places a number belongs. The first line is fine.
4. By asking before you use it. And since the compiler believes there's always a number, you're the one who has to remember:

   ```typescript
   if (tenth === undefined) {
     console.log("There's no tenth grade");
   }
   ```

::::{div}
:class: afondo
5. `number | undefined`: a number or nothing. You gain that it forces you to ask. You lose convenience, because it also forces you when you already know it's there.
6. `7 { x: 7, y: 0 }`. `q` and `p` are the same object. `r` is new: it copies the fields of `p` and then changes the `y`.
::::
