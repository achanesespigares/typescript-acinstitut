import { average, type Student } from "./grades.ts";
import { line } from "./texts.ts";

const students: Student[] = [
  { name: "Ana", grade: 9.25 },
  { name: "Leo", grade: 4 },
];
console.log(line(students[0]));
console.log("Average:", average(students));
