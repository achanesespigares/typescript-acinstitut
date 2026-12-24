function puesto(nombres: string[], busco: string): number {
  for (let i = 0; i < nombres.length; i++) {
    if (nombres[i] === busco) {
      return i;
    }
  }
}

console.log(puesto(["Ana", "Leo"], "Eva"));
