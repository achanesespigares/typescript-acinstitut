function withVat(base: number, vat: number = 21): number {
  const extra = (base * vat) / 100;
  return base + extra;
}

console.log(withVat(100));
console.log(withVat(100, 4));
