type Size = "S" | "M" | "L";

function price(size: Size): number {
  return size === "L" ? 12 : 10;
}

const order = { size: "M" };
console.log(price(order.size));
