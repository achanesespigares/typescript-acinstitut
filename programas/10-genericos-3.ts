function cambia<T, R>(lista: T[], f: (x: T) => R): R[] {
  const salida: R[] = [];
  for (const x of lista) {
    salida.push(f(x));
  }
  return salida;
}

const letras = cambia(["Ana", "Leonor"], (n) => n.length);
const aprobados = cambia([9, 4, 7], (n) => n >= 5);
const textos = cambia([9, 4], (n) => "Un " + n);
console.log(letras, aprobados, textos);
