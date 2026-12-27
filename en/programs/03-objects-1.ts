type Student = { name: string; grade: number };

const ana: Student = { name: "Ana", grade: 9 };
ana.grade = 10;
console.log(ana.name, ana.grade);
