type Order = { product: string; units: number };

function isOrder(x: unknown): x is Order {
  return typeof x === "object" && x !== null
    && "product" in x && typeof x.product === "string"
    && "units" in x && typeof x.units === "number";
}

function handle(text: string): string {
  const data: unknown = JSON.parse(text);
  if (isOrder(data)) {
    return "We need to make " + (data.units + 1);
  }
  return "This is not an order";
}

console.log(handle('{ "product": "bread", "units": 2 }'));
console.log(handle('{ "product": "bread", "units": "2" }'));
