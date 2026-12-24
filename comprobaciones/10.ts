// Lo que afirman el texto y el solucionario del capítulo 10. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig --target es2022 comprobaciones/10.ts && node comprobaciones/10.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Plano<T> = { [K in keyof T]: T[K] };
function vale<_T extends true>(): void {}

// texto · escribir <T> una sola vez no aporta nada; mejores() sin hueco pierde los nombres; map es cambia
function sinHueco(l: { nota: number }[]): { nota: number }[] { return l; }
// @ts-expect-error
() => sinHueco([{ nombre: "Ana", nota: 9 }].slice())[0].nombre;
["Ana"].map((n) => { vale<Igual<typeof n, string>>(); return n.length; });
vale<Igual<string[], Array<string>>>();
// 1
function ultimo<T>(lista: T[]): T | undefined {
  return lista[lista.length - 1];
}
console.log("1:", ultimo(["Ana", "Leo"]), ultimo([]));
// 2
function veces<T>(x: T, n: number): T[] { return Array(n).fill(x); }
const v1 = veces("ja", 3), v2 = veces(0, 5), v3 = veces([1], 2);
vale<Igual<typeof v1, string[]>>(); vale<Igual<typeof v2, number[]>>(); vale<Igual<typeof v3, number[][]>>(); console.log("2:", v1, v2, v3);
// 3
function largo(lista: unknown[]): number { return lista.length; }
function iguales<T>(a: T, b: T): boolean { return a === b; }
console.log("3:", largo([1, 2]), iguales(1, 1));
// @ts-expect-error
iguales(1, "1");
// 4
function busca<T extends { id: number }>(lista: T[], id: number): T | undefined {
  return lista.find((x) => x.id === id);
}
console.log("4:", busca([{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Leo" }], 2)?.nombre);
// 5
type Pagina<T> = { cosas: T[]; pagina: number; total: number };
const p: Pagina<string> = { cosas: ["Ana", "Leo"], pagina: 1, total: 4 };
console.log("5:", p.cosas.length);
