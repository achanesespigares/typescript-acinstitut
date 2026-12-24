function aNumero(precio: number | string): number {
  return Number(precio.replace(",", "."));
}

console.log(aNumero("1,20"));
