type Student = { name: string; email: string; grade: number };
type Form<T> = { [K in keyof T]: string };

function read(f: Form<Student>): Student {
  return { name: f.name, email: f.email, grade: Number(f.grade) };
}

console.log(read({ name: "Ana", email: "ana@school.example", grade: "9" }));
