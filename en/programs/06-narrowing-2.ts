function toNumber(price: number | string): number {
  if (typeof price === "string") {
    const withPoint = price.replace(",", ".");
    return Number(withPoint);
  }
  return price;
}

console.log(toNumber("1,20"));
console.log(toNumber(3.5));
