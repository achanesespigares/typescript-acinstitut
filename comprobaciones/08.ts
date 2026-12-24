// Lo que afirman el texto y el solucionario del capítulo 8. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig comprobaciones/08.ts && node comprobaciones/08.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function es<A, B>(_a: B, ok: Igual<A, B>): void { if (!ok) throw new Error("tipo"); }

// 1
function saluda(nombre?: string): string {
  return "Hola, " + (nombre ?? "quien seas");
}
function saluda2(nombre = "quien seas"): string { return "Hola, " + nombre; }
console.log("1:", saluda(), "|", saluda("Ana"), "|", saluda2());
// 2 y 3
const n = (x: unknown): any => x;
console.log("2:", n(0) ?? 50, n(0) || 50, "[" + (n("") ?? "Anónimo") + "]", n("") || "Anónimo");
console.log("3:", n(null) ?? 5, n(0) ?? 5, n("") || "nada", n(false) ?? true);
console.log("|| cambia:", [undefined, null, 0, "", false].map((x) => n(x) || "repuesto").join(" "));
console.log("?? cambia:", [undefined, null, 0, "", false].map((x) => n(x) ?? "repuesto"));
// 4
type Clase = { delegado?: { nombre: string; correo?: string } };
const correo = (c: Clase): string => c.delegado?.correo ?? "sin correo";
console.log("4:", correo({}), "|", correo({ delegado: { nombre: "Ana" } }), "|", correo({ delegado: { nombre: "Ana", correo: "a@b.c" } }));
// 5
const leo: { nombre: string; tutor?: string } = { nombre: "Leo" };
const tutor = leo.tutor ?? "sin tutor";
console.log("5:", tutor.toUpperCase());
// texto · notas[9] dice number; find avisa
const notas = [9, 7]; const x = notas[9]; es<number, typeof x>(x, true); const y = notas.find((v) => v > 9); es<number | undefined, typeof y>(y, true);
