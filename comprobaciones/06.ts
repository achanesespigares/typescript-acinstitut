// Lo que afirman el texto y el solucionario del capítulo 6. Los tipos los comprueba tsc; los valores, Node.
//   npx tsc --noEmit --strict --ignoreConfig comprobaciones/06.ts && node comprobaciones/06.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function es<A, B>(_a: B, ok: Igual<A, B>): void { if (!ok) throw new Error("tipo"); }

// 1 · A, B y C
function f(x: number | string | boolean): void {
  if (typeof x === "number") { es<number, typeof x>(x, true); }
  else if (typeof x === "boolean") { es<boolean, typeof x>(x, true); }
  else { es<string, typeof x>(x, true); }
}
f(1); f("a"); f(true);

// 2
function grita(texto: string | undefined): string {
  if (texto === undefined) {
    return "";
  }
  return texto.toUpperCase() + "!";
}
console.log("2:", grita("gol"), "[" + grita(undefined) + "]", "[" + grita("") + "]");

// 3 · en la última línea quedan las dos
function saluda(nombre: string | null): string {
  if (nombre) {
    return "Hola, " + nombre;
  }
  es<string | null, typeof nombre>(nombre, true);
  return "Hola";
}
console.log("3:", saluda("Ana"), "|", saluda(null), "|", saluda(""));

// 4
function enLista(para: string | string[]): string[] {
  if (Array.isArray(para)) {
    return para;
  }
  return [para];
}
console.log("4:", enLista("Ana"), enLista(["Ana", "Leo"]));

// 5
function anyo(fecha: Date | number): number {
  if (fecha instanceof Date) {
    return fecha.getFullYear();
  }
  return fecha;
}
console.log("5:", anyo(new Date(2026, 11, 24)), anyo(1605));

// 7 · la merienda, arreglada
const caja: { dulce: string | null } = { dulce: "turrón" };
function meriendo(): void {
  caja.dulce = null;
}
const dulce = caja.dulce;
if (dulce !== null) {
  meriendo();
  console.log("7:", dulce.toUpperCase());
}

// 8 · typeof null es "object"
function g(x: string[] | null | number): void {
  if (typeof x === "object") { es<string[] | null, typeof x>(x, true); }
}
g(null); console.log("8:", typeof null);

// Apartado 6 · as calla al compilador, y Node se estrella
function aNumero(precio: number | string): number {
  return Number((precio as string).replace(",", "."));
}
console.log("as:", aNumero("1,20"));
try { aNumero(3.5); } catch (e) { console.log("as:", String(e)); }

// Cuando se ha preguntado por todo, no queda nada
function h(x: number | string): void {
  if (typeof x === "number") return;
  if (typeof x === "string") return;
  es<never, typeof x>(x, true);
}
h(1);
console.log("suma sin convertir:", "1,20" + 3.5, "| Number:", Number("1,20"));
