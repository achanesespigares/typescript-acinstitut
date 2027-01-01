---
title: "A quiz in the browser"
subtitle: How do all the pieces fit together?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Starting point

A board game has a board, some rules and a box of cards.

The board doesn't know the rules. Neither do the cards. That's why you can change the cards without inventing another game.

## The question

We want a page that asks questions, says whether you got them right and counts the right ones. Where do you start?

## The idea

With **the types**. First you write down what there is. The code comes later, and almost writes itself.

| On the table | In the project | File |
|---|---|---|
| What pieces there are | The types | `types.ts` |
| The rules | From a state and an action, another state comes out | `game.ts` |
| Checking that the cards are in order | The boundary | `questions.ts` |
| The board | What you see | `draw.ts` |
| Sitting down to play | Putting it together | `main.ts` |

## Building it

### 1 · What there is

Reach for paper before the keyboard. At each moment of the game, what's going on?

- It's **asking** you.
- It has **graded** you, and it's waiting for you to continue.
- It has **finished**.

They're three phases, and they're nothing alike. At the end there's no “question number”. While it's asking, nobody knows yet whether you got it right. It's a tagged union, the one from chapter 7:

```{literalinclude} ../programs/22-quiz/types.ts
:language: typescript
```

With this you can no longer write an absurd state, like a finished game that keeps asking. **It doesn't compile.**

### 2 · The rules

:::{tip} Predict
You're in `graded` and someone clicks the same answer again. What should happen?
:::

```{literalinclude} ../programs/22-quiz/game.ts
:language: typescript
```

`next` doesn't touch the page, or store anything, or change the state it's given. You give it a state and an action, and it gives you **another** state.

And if the action doesn't belong at that moment, it returns the same one. A double click doesn't score twice.

### 3 · See for yourself

This is the **real** quiz, with its rules. Play, and look at where you are on the map.

```{anywidget} ../widgets/cuestionario.mjs
{"modo":"mapa","titulo":"Three states and three actions","etiqueta":"3 · The map","idea":"Every time you click, an action goes out. And the action leads to another state.",
"notas":{"inicio":"Answer the first question. Try getting it wrong, too.","bien":"The action `answer` has arrived. The answer is right: the score goes up by one, and on to `graded`.","mal":"The action `answer` has arrived. That wasn't it. It moves on to `graded` all the same, with the same score.","continue":"There are questions left: back to `asking`, with the number up by one.","final":"There were none left. Look at the state: `number` is gone, because here it doesn't mean anything.","again":"Back to the start. It's the same state as at the beginning.","atras":"**You've traveled into the past.** Nobody has undone anything: every state is still stored, and drawing it again is enough. If you answer now, another future begins."}}
```

When you get to the end, press one of the actions at the bottom. The page goes back to that moment.

We didn't program that: **it comes for free**. Since `next` never changes a state, the earlier ones are still intact. It's the **copy** from chapter 3, and not another name for the same card.

### 4 · The cards

The questions go in a separate file. Whoever writes them doesn't have to know how to program:

```{literalinclude} ../programs/22-quiz/web/questions.json
:language: json
```

`right` is the position of the answer in the list. You count from 0.

That file is **from outside**: there could be anything in it. So it goes through the boundary, as in chapter 15:

```{literalinclude} ../programs/22-quiz/questions.ts
:language: typescript
```

Notice two details:

- In the JSON there's no `kind`. **We put the tag on ourselves**, when we see whether there are choices.
- A type can't say “`right` is in the list”. Only the program can check that, and it's checked once, here.

Break it yourself. Or write your own questions: they work right away.

```{anywidget} ../widgets/cuestionario.mjs
{"modo":"frontera","titulo":"Everything that can come in wrong","etiqueta":"4 · The boundary","idea":"Change the file and look at what `readQuestions` says.",
"notas":{"inicio":"It's fine. Press one of the faults, or change the text by hand.","bien":"It gets through. And there's your new quiz, ready to play.","mal":"It doesn't get through, and it says why. Whoever wrote the questions can fix it without opening the program."},
"roturas":[{"nombre":"Missing comma","de":"7 / 2 in TypeScript?\",","a":"7 / 2 in TypeScript?\"","nota":"It isn't even JSON. The one that complains is `JSON.parse`: that message comes from the browser."},{"nombre":"Misspelled","de":"\"right\": 3.5","a":"\"rihgt\": 3.5","nota":"A typo. Without the boundary, no answer would be right, and nobody would know why."},{"nombre":"Not in the list","de":"\"right\": 2","a":"\"right\": 3","nota":"They were counting from 1. It's the easiest slip to make, and **the type doesn't see it**: 3 is as good a number as 2."},{"nombre":"Empty","de":"{ \"text\": \"When do types disappear?\",\n    \"choices\": [\"When you write them\", \"Before running\", \"Never\"],\n    \"right\": 1 },\n  { \"text\": \"What is 7 / 2 in TypeScript?\",\n    \"right\": 3.5 },\n  { \"text\": \"Some data comes in from outside. What type do you give it?\",\n    \"choices\": [\"any\", \"string\", \"unknown\"],\n    \"right\": 2 }\n","a":"","nota":"An empty list is perfectly good JSON. But you can't play a quiz with no questions."}]}
```

### 5 · The board

`draw` is given the state and draws all of it. When someone clicks, it doesn't decide anything: it passes the word on with `act`.

```{literalinclude} ../programs/22-quiz/draw.ts
:language: typescript
```

The text goes in with `textContent`. If someone writes an HTML tag in a question, you'll see the letters and nothing else.

### 6 · Putting it together

```{literalinclude} ../programs/22-quiz/main.ts
:language: typescript
```

(`find.ts` is the one from chapter 19.) Look at `act`: it's **event → state → draw**, one on each line. The fourth line is for people who don't use a mouse. Drawing erases the button they had just pressed, and you have to take them to the next one.

This is the whole project. Who imports whom?

- `game`, `questions` and `draw` only need `types`. They **don't know** one another.
- `main` knows them all, and does hardly anything.

### 7 · The tests

Since the rules know nothing about buttons, you can test them without opening a browser. A whole game is a list of actions:

```{literalinclude} ../programs/22-quiz/game.test.ts
:language: typescript
```

`actions.reduce(…)` starts at `START` and keeps applying `next`, one action after another. It's the same `reduce` that added up grades. Here it “adds up” moves.

### 8 · Getting it running

A folder with all the files, and inside it another one, `web`, with `questions.json` and this page:

```{literalinclude} ../programs/22-quiz/web/index.html
:language: html
```

`aria-live` makes a screen reader say out loud whatever changes.

You need two configurations, because there are two jobs. To **check** everything, `tsconfig.json`:

```{literalinclude} ../programs/22-quiz/tsconfig.json
:language: json
```

To **translate** only what goes to the page, `tsconfig.web.json`. It starts by copying the other one, with `extends`:

```{literalinclude} ../programs/22-quiz/tsconfig.web.json
:language: json
```

And in `package.json`, the buttons:

```{literalinclude} ../programs/22-quiz/package.json
:language: json
```

That's everything. In order:

```text
npm install -D typescript @types/node
npm run check
npm run web
cd web
python3 -m http.server
```

Open `http://localhost:8000`. To show it to other people, just upload the `web` folder to any site that serves files, like GitHub Pages.

:::{admonition} The same idea in three languages
:class: seealso
| | TypeScript | Elm | Rust |
|---|---|---|---|
| What can happen | A tagged union | `type Msg = …` | `enum Action { … }` |
| The rules | `next(…, state, action)` | `update msg model` | `fn next(state, action) -> State` |
| If you forget a case | Doesn't compile, with `strict` and the return type written down | Doesn't compile | Doesn't compile |

Elm is a small language, just for web pages. It made this way of organizing them popular. In React it's called `useReducer`.
:::

## Connections

- The map is an **automaton**: some states, and some arrows with names. A traffic light, an elevator and an ATM are the same thing.
- `next` is a function $f : S \times A \to S$. Playing is applying it many times, as in a recursive sequence: $s_{n+1} = f(s_n, a_n)$.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"haskell","ruta":"/en/chapters/io","texto":"The calculations on one side. What touches the world, on the other."},
{"libro":"r","ruta":"/en/chapters/shiny","texto":"A page that responds, made with R."}
]}
```

## What is still missing

The quiz works, and you've seen what's inside it thanks to the map. But we made the map ourselves.

What if you want to show the inside of **your** program?

## Exercises

1. **Your questions.** Write three about your subject in the viewer in section 4. Make one of them a number question.

2. **One more phase.** We want a welcome screen with a “Start” button. What do you change in `types.ts`? Who complains afterwards?

3. **Skipping.** Add the action `skip`: it goes to the next question without answering. Which files do you have to touch?

4. **One more test.** Write the test that makes sure `again` sets the score to zero.

::::{div}
:class: afondo
5. **With some margin.** If the right answer is 0.333, answering `0.33` should count. Where do you change it? And how much margin would you allow?

6. **Shuffling.** You want the questions to come out in a different order each time. Why should you **not** do it inside `next`?
::::

## Answers

1. If the boundary complains, look at which question it says. Remember that `right` counts from 0.

2. `| { phase: "welcome" }` in `State`, and `| { kind: "start" }` in `Action`. When you save, `game.ts` complains, because `next` no longer answers every action, and so does `draw.ts`, because on the welcome screen there's no `state.number`. The compiler makes you a list of what's missing.

3. Three: `types.ts` (the action), `game.ts` (the rule) and `draw.ts` (the button). The rule is the one for `continue`, but starting from `asking`:

   ```typescript
   case "skip": {
     if (state.phase !== "asking") return state;
     const number = state.number + 1;
     return number < questions.length
       ? { ...state, number }
       : { phase: "finished", score: state.score };
   }
   ```

4. One way:

   ```typescript
   test("playing again starts from zero", () => {
     assert.deepEqual(play([say("Paris"), { kind: "again" }]), START);
   });
   ```

::::{div}
:class: afondo
5. Only in `isRight`, which is what knows what getting it right means: `Math.abs(n - question.right) <= 0.005`. With that margin, `0.33` counts and `0.3` doesn't. If each question needs its own, the margin has to go in the type `Question`.

6. Because it would no longer be a function: with the same state and the same action, different things would come out. Neither the tests nor going back would work. You shuffle **once**, in `main.ts`, before starting.
::::
