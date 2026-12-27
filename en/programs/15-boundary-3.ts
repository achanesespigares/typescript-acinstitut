type Order = { product: string; units: number };

function read(data: unknown): Order | string {
  if (typeof data !== "object" || data === null) {
    return "Not an object";
  }
  if (!("product" in data) || typeof data.product !== "string") {
    return "The product is missing";
  }
  if (!("units" in data) || typeof data.units !== "number") {
    return "The units are not a number";
  }
  return { product: data.product, units: data.units };
}

console.log(read(7));
console.log(read({ units: 2 }));
console.log(read({ product: "bread", units: "2" }));
console.log(read({ product: "bread", units: 2, password: "1234" }));
