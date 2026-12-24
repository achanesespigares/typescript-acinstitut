type Alumno = { nombre: string; correo: string; nota: number };
type Cambio = Partial<Alumno>;

function corrige(alumno: Alumno, cambio: Cambio): Alumno {
  return { ...alumno, ...cambio };
}

const ana = { nombre: "Ana", correo: "ana@centro.es", nota: 8 };
console.log(corrige(ana, { nota: 9 }));
