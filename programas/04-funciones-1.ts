function conIva(base: number, iva: number = 21): number {
  const extra = (base * iva) / 100;
  return base + extra;
}

console.log(conIva(100));
console.log(conIva(100, 4));
