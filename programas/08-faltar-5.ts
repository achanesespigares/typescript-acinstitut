type Alumno = { nombre: string; tutor?: string };

const leo: Alumno = { nombre: "Leo" };
const tutor = leo.tutor!;
console.log(tutor.toUpperCase());
