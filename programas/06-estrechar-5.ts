function quedan(unidades: number | undefined): string {
  if (unidades !== undefined) {
    return "Quedan " + unidades;
  }
  return "No lo sabemos";
}

console.log(quedan(3));
console.log(quedan(undefined));
console.log(quedan(0));
