type Student = { name: string; grade: number };

const ana: Student = { name: "Ana", grade: 9 };
const other = ana;
const copy = { ...ana };
other.grade = 5;
console.log(ana.grade, copy.grade);
