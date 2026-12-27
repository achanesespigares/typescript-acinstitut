import { test } from "node:test";
import assert from "node:assert/strict";
import { START, isRight, next } from "./game.ts";
import { readQuestions } from "./questions.ts";
import type { Action } from "./types.ts";

const questions = readQuestions([
  { text: "Capital of France?", choices: ["Lyon", "Paris"], right: 1 },
  { text: "7 / 2?", right: 3.5 },
]);
const say = (answer: string): Action => ({ kind: "answer", answer });
const play = (actions: Action[]) =>
  actions.reduce((state, action) => next(questions, state, action), START);

test("a whole game", () => {
  const end = play([say("Paris"), { kind: "continue" }, say("3,5"), { kind: "continue" }]);
  assert.deepEqual(end, { phase: "finished", score: 2 });
});

test("answering twice doesn't score twice", () => {
  assert.deepEqual(play([say("Paris"), say("Paris")]), play([say("Paris")]));
});

test("you can't continue without answering", () => {
  assert.deepEqual(play([{ kind: "continue" }]), START);
});

test("an empty box is not a zero", () => {
  assert.equal(isRight({ kind: "number", text: "1 − 1?", right: 0 }, ""), false);
});

test("the right answer has to be in the list", () => {
  const broken = [{ text: "Yes or no?", choices: ["Yes", "No"], right: 2 }];
  assert.throws(() => readQuestions(broken), /Question 1/);
});
