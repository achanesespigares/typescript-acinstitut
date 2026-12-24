function aNumero(precio: number | string): number {
  if (typeof precio === "string") {
    const conPunto = precio.replace(",", ".");
    return Number(conPunto);
  }
  return precio;
}

console.log(aNumero("1,20"));
console.log(aNumero(3.5));
