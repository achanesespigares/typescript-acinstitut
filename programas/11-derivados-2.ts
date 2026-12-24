type Alumno = { nombre: string; correo: string; nota: number };
type Publico = Omit<Alumno, "correo">;

const enLaWeb: Publico = { nombre: "Ana", nota: 9 };
console.log(enLaWeb);
