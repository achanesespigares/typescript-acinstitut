type Alumno = { nombre: string; correo: string; nota: number };
type Campo = keyof Alumno;

function ordena(clase: Alumno[], campo: Campo): Alumno[] {
  return [...clase].sort((a, b) => (a[campo] < b[campo] ? -1 : 1));
}

console.log(ordena([], "nota"));
console.log(ordena([], "notas"));
