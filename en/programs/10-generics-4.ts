function best<T extends { grade: number }>(list: T[]): T[] {
  return [...list].sort((a, b) => b.grade - a.grade);
}

const students = best([{ name: "Leo", grade: 4 }, { name: "Ana", grade: 9 }]);
const exams = best([{ unit: 1, grade: 6 }, { unit: 2, grade: 8 }]);
const books = best([{ title: "Don Quixote" }]);
