type Student = { name: string; email: string; grade: number };
type Field = keyof Student;

function sortBy(students: Student[], field: Field): Student[] {
  return [...students].sort((a, b) => (a[field] < b[field] ? -1 : 1));
}

console.log(sortBy([], "grade"));
console.log(sortBy([], "grades"));
