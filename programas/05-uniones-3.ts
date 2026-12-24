function puesto(nombres: string[], busco: string): number | undefined {
  for (let i = 0; i < nombres.length; i++) {
    if (nombres[i] === busco) {
      return i;
    }
  }
  return undefined;
}

const donde = puesto(["Ana", "Leo"], "Leo");
if (donde !== undefined) {
  console.log("Puesto", donde + 1);
}
