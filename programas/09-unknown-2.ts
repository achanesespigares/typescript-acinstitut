function describe(dato: unknown): string {
  if (typeof dato === "string") {
    return "Un texto de " + dato.length + " letras";
  }
  if (typeof dato === "number") {
    return "Un número: " + dato.toFixed(1);
  }
  return "No sé qué es";
}

console.log(describe("Ana"));
console.log(describe(17));
console.log(describe([1, 2]));
