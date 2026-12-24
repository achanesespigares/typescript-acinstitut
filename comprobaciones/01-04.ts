// Lo que afirman el texto y los solucionarios de los capítulos 1 a 4.
//   npx tsc --noEmit --strict --ignoreConfig comprobaciones/01-04.ts && node comprobaciones/01-04.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function es<A, B>(_a: B, _ok: Igual<A, B>): void {}

// Capítulo 1
function saluda(nombre: string, veces: number): string { return ("Hola, " + nombre + ". ").repeat(veces); }
console.log("1.1:", 10 / 0, "| 1.2:", saluda("Ana", 2), "| undefined * 3 =", (undefined as any) * 3);

// Capítulo 2
let a = 3.5; let b = "3.5"; let c = 3 > 5; const d = 10;
es<number, typeof a>(a, true); es<string, typeof b>(b, true); es<boolean, typeof c>(c, true); es<10, typeof d>(d, true);
console.log("2.2:", 2 + Number("12"));
console.log("2.4:", Number("12"), Number("abc"), Number(""), Number("12 €"), Number("1,5"), Number("1.5"));
console.log("2 números:", 7 / 2, 0.1 + 0.2, 0.1 + 0.2 === 0.3, 9007199254740992 + 1, Math.trunc(7 / 2), 7 % 2);
let ciudad = "Vic"; const otraCiudad = "Vic"; es<string, typeof ciudad>(ciudad, true); es<"Vic", typeof otraCiudad>(otraCiudad, true);
const quien = "Ana", cuantos = 3; console.log(`2: ${quien} tiene ${cuantos + 1} entradas`);

// Capítulo 3
type Libro = { titulo: string; paginas: number; leido: boolean };
const libros: Libro[] = [{ titulo: "Quijote", paginas: 1100, leido: false }, { titulo: "Platero", paginas: 180, leido: true }];
let paginas = 0;
for (const libro of libros) {
  if (libro.leido) {
    paginas += libro.paginas;
  }
}
console.log("3.2:", paginas);
const notas = [9, 4, 7, 8]; const decima = notas[9];
if (decima === undefined) { console.log("3.4: no hay décima"); }
type Punto = { x: number; y: number }; const p: Punto = { x: 1, y: 2 }; const q = p; q.x = 7; const r = { ...p, y: 0 }; console.log("3.6:", p.x, r);
const pareja: [string, number] = ["Ana", 9]; es<string, typeof pareja[0]>(pareja[0], true); es<number, typeof pareja[1]>(pareja[1], true);

// Capítulo 4
function area(base: number, altura: number = base): number { return base * altura; }
function mayor(xs: number[]): number { let m = xs[0]; for (const n of xs) { if (n > m) { m = n; } } return m; }
function puesto(nombres: string[], busco: string): number | undefined {
  for (let i = 0; i < nombres.length; i++) {
    if (nombres[i] === busco) {
      return i;
    }
  }
  return undefined;
}
console.log("4.1:", area(3, 2), area(3), "| 4.2:", mayor([4, 9, 7]), mayor([]), "| 4.3:", puesto(["Ana", "Leo"], "Leo"), puesto(["Ana", "Leo"], "Eva"));
const nombres = ["Ana", "Leonor", "Pau"];
const letras = nombres.map((n) => n.length); es<number[], typeof letras>(letras, true);
console.log("4.4:", letras, nombres.filter((n) => n.length > 3));
function dosVeces(f: (n: number) => number, x: number): number { return f(f(x)); }
console.log("4.6:", dosVeces((n) => n * 3, 2));
