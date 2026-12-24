import type { Alumno } from "./notas.ts";
import { redondea } from "./numeros.ts";
console.log("Se prepara textos.ts");

export function linea(alumno: Alumno): string {
  return alumno.nombre + ": " + redondea(alumno.nota);
}
