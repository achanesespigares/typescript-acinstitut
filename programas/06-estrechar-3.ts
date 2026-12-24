function cuantos(para: string | string[] | null): number {
  if (para === null) {
    return 0;
  }
  if (Array.isArray(para)) {
    return para.length;
  }
  return 1;
}

console.log(cuantos(["Ana", "Leo"]));
console.log(cuantos("Ana"));
