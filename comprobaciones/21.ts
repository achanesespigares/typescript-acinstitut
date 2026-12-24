// Los seis fallos del capítulo 21, arreglados, y lo que caza cada opción (ejercicio 1).
//   npx tsc --noEmit --ignoreConfig --strict --noUncheckedIndexedAccess --exactOptionalPropertyTypes --noImplicitReturns --noUnusedLocals comprobaciones/21.ts
function saluda(nombre: string): string {
  return "Hola, " + nombre;
}

function primera(notas: number[]): number | undefined {
  return notas[0];
}

function precio(talla: string): number {
  return talla === "L" ? 12 : 10;
}

type Ficha = { nombre: string; apodo?: string };
const ana: Ficha = { nombre: "Ana" };
const tutor: string | null = null;

console.log(saluda(ana.nombre), primera([]), precio("S"), tutor);

{
  // @ts-expect-error strict
  const x: string = undefined;
  // @ts-expect-error noUncheckedIndexedAccess
  [1][3].toFixed();
  // @ts-expect-error strict
  function f(a) { return a; }
  // @ts-expect-error noUnusedLocals
  const sobra = 1;
  console.log(typeof x, typeof f);
}
export {};
