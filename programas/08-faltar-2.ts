type Alumno = { nombre: string; tutor?: string };

function avisa(alumno: Alumno): string {
  if (alumno.tutor === undefined) {
    return "Para la familia de " + alumno.nombre;
  }
  return "Para " + alumno.tutor;
}

console.log(avisa({ nombre: "Ana", tutor: "Marta" }));
console.log(avisa({ nombre: "Leo" }));
