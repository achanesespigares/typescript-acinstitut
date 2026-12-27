type Student = { name: string; guardian?: string };

const students: Student[] = [{ name: "Ana", guardian: "Marta" }, { name: "Leo" }];
const ana = students.find((s) => s.name === "Ana");
const eva = students.find((s) => s.name === "Eva");
const one = ana?.guardian;
const other = eva?.guardian ?? "no guardian";
console.log(one, other);
