function mejores<T extends { nota: number }>(lista: T[]): T[] {
  return [...lista].sort((a, b) => b.nota - a.nota);
}

const clase = mejores([{ nombre: "Leo", nota: 4 }, { nombre: "Ana", nota: 9 }]);
const examenes = mejores([{ tema: 1, nota: 6 }, { tema: 2, nota: 8 }]);
const libros = mejores([{ titulo: "Platero y yo" }]);
