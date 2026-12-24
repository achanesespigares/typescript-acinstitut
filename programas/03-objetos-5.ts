type Alumno = { nombre: string; nota: number };

const ana: Alumno = { nombre: "Ana", nota: 9 };
const otra = ana;
const copia = { ...ana };
otra.nota = 5;
console.log(ana.nota, copia.nota);
