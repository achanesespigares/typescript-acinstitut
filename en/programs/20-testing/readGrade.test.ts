import { test } from "node:test";
import assert from "node:assert/strict";
import { readGrade } from "./readGrade.ts";

test("understands the comma", () => {
  assert.equal(readGrade("7,5"), 7.5);
});

test("zero is a grade", () => {
  assert.equal(readGrade("0"), 0);
});

test("an empty box is not a zero", () => {
  assert.equal(readGrade("  "), undefined);
});

test("a word is not a grade", () => {
  assert.equal(readGrade("ten"), undefined);
});

test("more than 10 is not allowed", () => {
  assert.equal(readGrade("11"), undefined);
});
