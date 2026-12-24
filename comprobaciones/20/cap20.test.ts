// Lo que afirman el texto y el solucionario del capítulo 20.   node --test comprobaciones/20/cap20.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { leeNota } from "../../programas/20-pruebas/leeNota.ts";
function pide(quien: string, tarda: number): Promise<number> { return new Promise((listo, mal) => { setTimeout(() => (quien === "Leo" ? mal(new Error("Leo")) : listo(9)), tarda); }); }
function primero<T>(lista: T[]): T | undefined { return lista[0]; }
function media(l: number[]): number { return l.reduce((s, n) => s + n, 0) / l.length; }
test("trae la nota de Ana", async () => {
  assert.equal(await pide("Ana", 10), 9);
});
test("si Leo no contesta, falla", async () => {
  await assert.rejects(pide("Leo", 10));
});
test("equal y deepEqual", () => { assert.notEqual({ a: 1 }, { a: 1 }); assert.deepEqual({ a: 1 }, { a: 1 }); });
test("tipos", () => {
  // @ts-expect-error · una nota puede faltar, y hay que mirarlo antes
  const doble: number = leeNota("7") * 2;
  assert.equal(doble, 14);
});
test("2 · la sexta avería pasa las cinco, y cae con el 10", () => {
  const mala = (t: string): number | undefined => { if (t.trim() === "") return undefined; const n = Number(t.replace(",", ".")); return n >= 0 && n < 10 ? n : undefined; };
  assert.deepEqual(["7,5", "0", "  ", "diez", "11"].map(mala), [7.5, 0, undefined, undefined, undefined]); assert.notEqual(mala("10"), 10); assert.equal(leeNota("10"), 10);
});
test("3 · una prueba sin pilas", () => { const m = media([]); assert.equal(m, m); assert.ok(Number.isNaN(m)); });
test("no molesta un espacio detrás", () => {
  assert.equal(leeNota("7.5 "), 7.5);
});
test("da el primero", () => { assert.equal(primero(["Ana", "Leo"]), "Ana"); });
test("con uno solo, ese", () => { assert.equal(primero([7]), 7); });
test("con la lista vacía, nada", () => { assert.equal(primero([]), undefined); });
