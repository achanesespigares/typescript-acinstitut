type Talla = "S" | "M" | "L" | "XL";

function nunca(x: never): never {
  throw new Error("Falta un caso: " + x);
}

function precio(talla: Talla): number {
  if (talla === "S") {
    return 9;
  }
  if (talla === "M") {
    return 10;
  }
  if (talla === "L") {
    return 12;
  }
  return nunca(talla);
}

console.log(precio("L"));
