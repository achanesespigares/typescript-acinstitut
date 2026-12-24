import { redondea } from "./numeros.ts";
console.log("Se prepara notas.ts");

export type Alumno = { nombre: string; nota: number };

export function media(clase: Alumno[]): number {
  let suma = 0;
  for (const alumno of clase) {
    suma += alumno.nota;
  }
  return redondea(suma / clase.length);
}
