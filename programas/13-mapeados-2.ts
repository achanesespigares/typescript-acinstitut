type Alumno = { nombre: string; correo: string; nota: number };
type Formulario<T> = { [K in keyof T]: string };

function lee(f: Formulario<Alumno>): Alumno {
  return { nombre: f.nombre, correo: f.correo, nota: Number(f.nota) };
}

console.log(lee({ nombre: "Ana", correo: "ana@centro.es", nota: "9" }));
