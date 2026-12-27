type Student = { name: string; email: string; grade: number };
type Change = Partial<Student>;

function update(student: Student, change: Change): Student {
  return { ...student, ...change };
}

const ana = { name: "Ana", email: "ana@school.example", grade: 8 };
console.log(update(ana, { grade: 9 }));
