function saluda(nombre) {
  return "Hola, " + nombre;
}

function primera(notas: number[]): number {
  return notas[0];
}

function precio(talla: string) {
  const iva = 21;
  if (talla === "L") {
    return 12;
  }
}

type Ficha = { nombre: string; apodo?: string };
const ana: Ficha = { nombre: "Ana", apodo: undefined };
const tutor: string = null;

console.log(saluda(ana.nombre), primera([]), precio("S"), tutor);
