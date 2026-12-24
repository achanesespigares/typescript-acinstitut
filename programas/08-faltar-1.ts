type Alumno = { nombre: string; tutor?: string };

function avisa(alumno: Alumno): string {
  return "Para " + alumno.tutor.toUpperCase();
}
