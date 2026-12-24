type Alumno = { nombre: string; nota: number };

function saluda(x: unknown): void {
  if (x instanceof Alumno) {
    console.log("Hola");
  }
}
