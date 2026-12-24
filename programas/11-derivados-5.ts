function dame<T, K extends keyof T>(ficha: T, campo: K): T[K] {
  return ficha[campo];
}

const ana = { nombre: "Ana", nota: 9, repite: false };
const a = dame(ana, "nombre");
const b = dame(ana, "nota");
const c = dame(ana, "repite");
const d = dame(ana, "edad");
