// Lo que afirman el texto y el solucionario del capítulo 5. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig comprobaciones/05.ts && node comprobaciones/05.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function es<A, B>(_a: B, ok: Igual<A, B>): void { if (!ok) throw new Error("tipo"); }

type Talla = "S" | "M" | "L";
function precio(talla: Talla): number { return talla === "L" ? 12 : 10; }

// texto · «if (donde)» no escribiría nada con Ana, que está en el puesto 0
function puesto(nombres: string[], busco: string): number | undefined {
  for (let i = 0; i < nombres.length; i++) { if (nombres[i] === busco) { return i; } }
  return undefined;
}
const dAna = puesto(["Ana", "Leo"], "Ana"); console.log("puesto de Ana:", dAna, dAna ? "escribe" : "no escribe");
// texto · los campos se ensanchan; una constante suelta, no
const pedido = { talla: "M" }; es<{ talla: string }, typeof pedido>(pedido, true); pedido.talla = "hola";
const talla = "M"; es<"M", typeof talla>(talla, true);

// 1
type Luz = "rojo" | "ámbar" | "verde";
function puedoPasar(luz: Luz): boolean { return luz === "verde"; }
console.log("1:", puedoPasar("verde"), puedoPasar("ámbar"));
// 2
type Dado = 1 | 2 | 3 | 4 | 5 | 6;
const a: Dado = 6;
// @ts-expect-error
const b: Dado = 7;
const c: number = a;
// @ts-expect-error
const d: Dado = c;
console.log("2:", a, b, c, d);
// 3
function nota(notas: number[], n: number): number | undefined {
  if (n < 0 || n >= notas.length) { return undefined; }
  return notas[n];
}
console.log("3:", nota([9, 7], 1), nota([9, 7], 2));
// 4
function comun(x: string | string[]): void {
  console.log("4:", x.length, x.includes("a"));
  // @ts-expect-error
  x.push;
  // @ts-expect-error
  x.toUpperCase;
}
comun("casa"); comun(["casa"]);
// 5
const p1: { talla: Talla } = { talla: "M" }; const p2 = { talla: "M" } as const;
console.log("5:", precio(p1.talla), precio(p2.talla)); p1.talla = "S";
// @ts-expect-error Cannot assign to 'talla' because it is a read-only property.
(() => { p2.talla = "S"; });
