import { test } from "node:test";
import assert from "node:assert/strict";
import { EMPIEZA, esBuena, siguiente } from "./juego.ts";
import { leePreguntas } from "./preguntas.ts";
import type { Accion } from "./tipos.ts";

const preguntas = leePreguntas([
  { texto: "¿Capital de Francia?", opciones: ["Lyon", "París"], buena: 1 },
  { texto: "¿7 / 2?", buena: 3.5 },
]);
const di = (respuesta: string): Accion => ({ tipo: "responde", respuesta });
const juega = (acciones: Accion[]) =>
  acciones.reduce((estado, accion) => siguiente(preguntas, estado, accion), EMPIEZA);

test("una partida entera", () => {
  const final = juega([di("París"), { tipo: "sigue" }, di("3,5"), { tipo: "sigue" }]);
  assert.deepEqual(final, { fase: "final", aciertos: 2 });
});

test("responder dos veces no suma dos aciertos", () => {
  assert.deepEqual(juega([di("París"), di("París")]), juega([di("París")]));
});

test("no se puede seguir sin responder", () => {
  assert.deepEqual(juega([{ tipo: "sigue" }]), EMPIEZA);
});

test("la casilla vacía no es un cero", () => {
  assert.equal(esBuena({ tipo: "numero", texto: "¿1 − 1?", buena: 0 }, ""), false);
});

test("la buena tiene que estar en la lista", () => {
  const rota = [{ texto: "¿Sí o no?", opciones: ["Sí", "No"], buena: 2 }];
  assert.throws(() => leePreguntas(rota), /Pregunta 1/);
});
