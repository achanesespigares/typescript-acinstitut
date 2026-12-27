type Size = "S" | "M" | "L";

function price(size: Size): number {
  if (size === "L") {
    return 12;
  }
  return 10;
}

console.log(price("M"));
console.log(price("L"));
