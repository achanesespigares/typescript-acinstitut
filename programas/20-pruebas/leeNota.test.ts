import { test } from "node:test";
import assert from "node:assert/strict";
import { leeNota } from "./leeNota.ts";

test("entiende la coma", () => {
  assert.equal(leeNota("7,5"), 7.5);
});

test("el cero es una nota", () => {
  assert.equal(leeNota("0"), 0);
});

test("la casilla vacía no es un cero", () => {
  assert.equal(leeNota("  "), undefined);
});

test("un texto no es una nota", () => {
  assert.equal(leeNota("diez"), undefined);
});

test("más de 10 no vale", () => {
  assert.equal(leeNota("11"), undefined);
});
