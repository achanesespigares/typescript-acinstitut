type Size = "S" | "M" | "L" | "XL";

function impossible(x: never): never {
  throw new Error("Missing case: " + x);
}

function price(size: Size): number {
  if (size === "S") {
    return 9;
  }
  if (size === "M") {
    return 10;
  }
  if (size === "L") {
    return 12;
  }
  return impossible(size);
}

console.log(price("L"));
