// Lo que afirman el texto y el solucionario del capítulo 15. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig --target es2024 --lib es2024,dom comprobaciones/15.ts && node comprobaciones/15.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function vale<_T extends true>(): void {}

type Pedido = { producto: string; unidades: number };
function esPedido(x: unknown): x is Pedido {
  return typeof x === "object" && x !== null
    && "producto" in x && typeof x.producto === "string"
    && "unidades" in x && typeof x.unidades === "number";
}
// texto · JSON.parse da any; un formulario: "" da 0 y "dos" da NaN; lo guardado, string | null
const j = JSON.parse("1"); vale<Igual<0 extends 1 & typeof j ? 1 : 0, 1>>(); console.log("Number:", Number(""), Number("dos"));
type G = ReturnType<Storage["getItem"]>; vale<Igual<G, string | null>>(); type J = Awaited<ReturnType<Response["json"]>>; vale<Igual<0 extends 1 & J ? 1 : 0, 1>>();
// @ts-expect-error · con unknown no hay manera de saltarse el control
(() => { const d: unknown = JSON.parse("{}"); return d.unidades; });
// 2
function esPunto(x: unknown): x is { x: number; y: number } {
  return typeof x === "object" && x !== null
    && "x" in x && typeof x.x === "number"
    && "y" in x && typeof x.y === "number";
}
console.log("2:", esPunto({ x: 1, y: 2 }), esPunto({ x: 1 }), esPunto(null), esPunto({ x: 1, y: "2" }));
// 3
function esListaDeTextos(x: unknown): x is string[] {
  return Array.isArray(x) && x.every((t) => typeof t === "string");
}
console.log("3:", esListaDeTextos(["a"]), esListaDeTextos(["a", 1]), esListaDeTextos("a"), esListaDeTextos([]));
// 4
function leeNota(texto: string): number | undefined {
  if (texto.trim() === "") {
    return undefined;
  }
  const n = Number(texto.replace(",", "."));
  return n >= 0 && n <= 10 ? n : undefined;
}
console.log("4:", ["", " ", "0", "7,5", "11", "diez", "-1"].map(leeNota));
// 5
function esListaDePedidos(x: unknown): x is Pedido[] { return Array.isArray(x) && x.every(esPedido); }
console.log("5:", esListaDePedidos([{ producto: "pan", unidades: 2 }]), esListaDePedidos([{ producto: "pan" }]));
