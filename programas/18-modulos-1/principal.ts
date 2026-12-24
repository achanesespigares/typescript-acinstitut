import { media, type Alumno } from "./notas.ts";
import { linea } from "./textos.ts";

const clase: Alumno[] = [
  { nombre: "Ana", nota: 9.25 },
  { nombre: "Leo", nota: 4 },
];
console.log(linea(clase[0]));
console.log("Media:", media(clase));
