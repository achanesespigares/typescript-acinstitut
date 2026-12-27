function toNumber(price: number | string): number {
  return Number(price.replace(",", "."));
}

console.log(toNumber("1,20"));
