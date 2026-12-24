// Lo que afirman el texto y el solucionario del capítulo 7. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig comprobaciones/07.ts && node comprobaciones/07.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function es<A, B>(_a: B, ok: Igual<A, B>): void { if (!ok) throw new Error("tipo"); }

// texto · sin prometer lo que devuelve, el compilador apunta «string | undefined» y calla
type Tarjeta = { tipo: "tarjeta"; numero: string }; type Movil = { tipo: "movil"; telefono: string }; type Bono = { tipo: "bono"; codigo: string };
function recibo(p: Tarjeta | Movil | Bono) { switch (p.tipo) { case "tarjeta": return "t"; case "movil": return "m"; } }
const rb = recibo({ tipo: "bono", codigo: "X" }); es<"t" | "m" | undefined, typeof rb>(rb, true); console.log("bono:", rb);
// texto · todo a la vez se puede escribir; con etiquetas, no
type Estado = { cargando: boolean; notas?: number[]; motivo?: string };
const lio: Estado = { cargando: true, notas: [9], motivo: "sin conexión" }; void lio;
type E2 = { tipo: "cargando" } | { tipo: "listo"; notas: number[] } | { tipo: "fallo"; motivo: string };
// @ts-expect-error
const lio2: E2 = { tipo: "cargando", notas: [9], motivo: "sin conexión" }; void lio2;
// apartado 5
{ type Circulo = { radio: number }; type Rectangulo = { base: number; altura: number };
  const areaDe = function (f: Circulo | Rectangulo): number {
    if ("radio" in f) { return Math.PI * f.radio ** 2; }
    return f.base * f.altura;
  };
  console.log("in:", areaDe({ radio: 1 }).toFixed(4), areaDe({ base: 2, altura: 3 })); }

// 1
type Circulo = { tipo: "circulo"; radio: number };
type Cuadrado = { tipo: "cuadrado"; lado: number };
function area(f: Circulo | Cuadrado): number {
  switch (f.tipo) {
    case "circulo":
      return Math.PI * f.radio ** 2;
    case "cuadrado":
      return f.lado ** 2;
  }
}
console.log("1:", area({ tipo: "circulo", radio: 1 }).toFixed(4), area({ tipo: "cuadrado", lado: 3 }));
// 2
type Rectangulo = { tipo: "rectangulo"; base: number; altura: number };
// @ts-expect-error Function lacks ending return statement and return type does not include 'undefined'.
function area2(f: Circulo | Cuadrado | Rectangulo): number { switch (f.tipo) { case "circulo": return 1; case "cuadrado": return 2; } }
function area3(f: Circulo | Cuadrado | Rectangulo): number { switch (f.tipo) { case "circulo": return 1; case "cuadrado": return 2; case "rectangulo": return f.base * f.altura; } }
console.log("2:", area3({ tipo: "rectangulo", base: 2, altura: 3 })); void area2;
// 3
type Perro = { tipo: string; raza: string }; type Gato = { tipo: string; color: string };
function quien(x: Perro | Gato): void { if (x.tipo === "perro") { es<Perro | Gato, typeof x>(x, true); } }
quien({ tipo: "perro", raza: "galgo" });
// 4
type Puerta =
  | { estado: "abierta" }
  | { estado: "cerrada" }
  | { estado: "con llave"; quien: string };
const ok: Puerta = { estado: "con llave", quien: "Ana" }; void ok;
// @ts-expect-error
const mala: Puerta = { estado: "abierta", quien: "Ana" }; void mala;
// 5
type Division = { ok: true; valor: number } | { ok: false; motivo: string };
function divide(a: number, b: number): Division {
  if (b === 0) {
    return { ok: false, motivo: "No se puede dividir entre 0" };
  }
  return { ok: true, valor: a / b };
}
const r = divide(10, 0);
console.log("5:", r.ok ? r.valor : r.motivo);
// @ts-expect-error
r.valor;
