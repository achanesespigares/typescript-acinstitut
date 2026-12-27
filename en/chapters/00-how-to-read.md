---
title: How to read this book
subtitle: What you need and what you're going to see
---

## Who it's for

For you, if you have written a program or two and want to make pages or tools that don't break the first time someone uses them. If you know what a variable, an `if`, a loop and a function are, that's enough. If not, start with the [Python book](https://python.antonychanes.com/en/).

## What TypeScript is

JavaScript is the language of web browsers. TypeScript is JavaScript with one more thing: you can say **what each piece of data is**, and a compiler reads your program before it runs and points out what doesn't fit.

After that, the types are erased and what's left is JavaScript.

## The viewers

This book shows **what the compiler knows** at every line.

```{anywidget} ../widgets/sabe.mjs
{"archivo":"datos/lecturas/06-narrowing-3.json","titulo":"A program, line by line","etiqueta":"Try it","idea":"You don't have to understand it yet: it comes from chapter 6. Just look at how it works.",
"notas":{
"2":"The highlighted line is the one the compiler is reading. Next to it, what it knows: each **tile** is something the data could be.",
"3":"A fallen tile is something that, at this line, is no longer possible.",
"5":"At another line, it knows something else.",
"6":"The “Prediction” button lets you tap the tiles before you see the answer.",
"8":"And “The program runs” shows what really happens when it runs, with its values."}}
```

They don't calculate anything on their own. They show what the TypeScript 7.1 compiler answered when we asked it, and what Node did when it ran that same program.

## The two routes

Anything that isn't essential is marked **In depth**. This switch hides it, and the book still makes sense:

```{anywidget} ../widgets/rutas.mjs
{}
```
