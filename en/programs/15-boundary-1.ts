type Order = { product: string; units: number };

const text = '{ "product": "bread", "units": "2" }';
const order = JSON.parse(text) as Order;
const total = order.units + 1;
console.log("We need to make", total);
