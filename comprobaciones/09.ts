// Lo que afirman el texto y el solucionario del capítulo 9. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig comprobaciones/09.ts && node comprobaciones/09.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function es<A, B>(_a: B, ok: Igual<A, B>): void { if (!ok) throw new Error("tipo"); }

function nunca(x: never): never { throw new Error("Falta un caso: " + x); }
// texto · JSON.parse da any; e es unknown; lo que se une con never y unknown
const j = JSON.parse("1"); es<0 extends 1 & typeof j ? "any" : "no", "any">("any", true);
try { throw 7; } catch (e) { es<unknown, typeof e>(e, true); console.log("se puede lanzar un", e); }
es<string, string | never>("", true); es<unknown, string | unknown>("", true); es<number, number | never>(1, true); es<unknown, number | unknown>(1, true);
// texto · la alarma salta también donde no se devuelve nada; el otro aviso, no
type T = "S" | "M";
function calla(t: T): void { switch (t) { case "S": console.log("S"); } }
function avisa(t: T): void {
  switch (t) {
    case "S": console.log("S"); break;
    // @ts-expect-error
    default: nunca(t);
  }
}
calla("M"); avisa("S");
// grieta
function primero(lista: unknown[]): unknown {
  return lista[0];
}
const pr = primero(["Ana"]); es<unknown, typeof pr>(pr, true);

// 1
function enMayusculas(dato: unknown): string {
  return typeof dato === "string" ? dato.toUpperCase() : "?";
}
console.log("1:", enMayusculas("ana"), enMayusculas(3));
// 2 (declaradas aparte para que no se estreche por el valor inicial)
let a: unknown = 5; let b: any = 5;
// @ts-expect-error
const c: number = a;
const d: number = b;
const e: unknown = "hola";
const f: string = b;
console.log("2:", c, d, e, f, typeof f);
// 4
type Tarjeta = { tipo: "tarjeta"; numero: string }; type Bono = { tipo: "bono"; codigo: string };
function recibo(pago: Tarjeta | Bono): string {
  switch (pago.tipo) {
    case "tarjeta":
      return "t";
    default:
      // @ts-expect-error Argument of type 'Bono' is not assignable to parameter of type 'never'.
      return nunca(pago);
  }
}
void recibo;
// 5
function cuantos(dato: unknown): number {
  if (Array.isArray(dato) || typeof dato === "string") {
    return dato.length;
  }
  return 0;
}
console.log("5:", cuantos([1, 2]), cuantos("Ana"), cuantos(7));
