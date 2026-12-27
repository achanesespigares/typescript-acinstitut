type Student = { name: string; email: string; grade: number };
type Public = Omit<Student, "email">;

const onTheWeb: Public = { name: "Ana", grade: 9 };
console.log(onTheWeb);
