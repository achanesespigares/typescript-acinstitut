type Alumno = { nombre: string; correo: string; nota: number };
type Avisos<T> = {
  [K in keyof T as `cambia${Capitalize<string & K>}`]: (valor: T[K]) => void;
};

const avisos: Avisos<Alumno> = {
  cambiaNombre: (valor) => console.log("Ahora se llama", valor),
  cambiaCorreo: (valor) => console.log("Escribir a", valor),
  cambiaNota: (valor) => console.log("Sube a", valor.toFixed(1)),
};
avisos.cambiaNota(9);
