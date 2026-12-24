type Alumno = { nombre: string; nota: number };

const clase: Alumno[] = [
  { nombre: "Ana", nota: 9 },
  { nombre: "Leo", nota: 4 },
];
for (const alumno of clase) {
  if (alumno.nota < 5) {
    console.log("Repasa con", alumno.nombre);
  }
}
