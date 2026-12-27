type Order = { product: string; units: number };

function isOrder(x: unknown): x is Order {
  return x !== null;
}

const data: unknown = 7;
if (isOrder(data)) {
  console.log(data.product.toUpperCase());
}
