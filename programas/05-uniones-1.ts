type Talla = "S" | "M" | "L";

function precio(talla: Talla): number {
  if (talla === "L") {
    return 12;
  }
  return 10;
}

console.log(precio("M"));
console.log(precio("L"));
