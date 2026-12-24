type Alumno = { nombre: string; nota: number };

const ana: Alumno = { nombre: "Ana", nota: 9 };
ana.nota = 10;
console.log(ana.nombre, ana.nota);
