type Alumno = { nombre: string; correo: string; nota: number };
type Opcional<T> = { [K in keyof T]?: T[K] };

const cambio: Opcional<Alumno> = { nota: 9 };
console.log(cambio);
