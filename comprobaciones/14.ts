// Lo que afirman el texto y el solucionario del capítulo 14. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig --target es2024 --lib es2024,dom comprobaciones/14.ts && node comprobaciones/14.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function vale<_T extends true>(): void {}

type Punto = { x: number; y: number };
function lejos(p: Punto, tope: number = 10): boolean {
  return p.x > tope || p.y > tope;
}
console.log("1:", lejos({ x: 1, y: 11 }));
// 2
const x: unknown = new Date();
// @ts-expect-error
console.log("2:", typeof x === "Alumno", x instanceof Date, typeof {});
// 3
const n = "5" as unknown as number; console.log("3:", n + n);
// 4
const DIAS = ["lunes", "martes"] as const;
type Dia = (typeof DIAS)[number]; vale<Igual<Dia, "lunes" | "martes">>(); void DIAS;
