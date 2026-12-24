type Alumno = { nombre: string; nota: number };

function media(clase: Alumno[]): number {
  let suma: number = 0;
  for (const alumno of clase) {
    suma += alumno.nota;
  }
  return suma / clase.length;
}

const clase: Alumno[] = [{ nombre: "Ana", nota: 9 }, { nombre: "Leo", nota: 4 }];
console.log(media(clase));
