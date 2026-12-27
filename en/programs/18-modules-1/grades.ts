import { round } from "./numbers.ts";
console.log("Preparing grades.ts");

export type Student = { name: string; grade: number };

export function average(students: Student[]): number {
  let total = 0;
  for (const student of students) {
    total += student.grade;
  }
  return round(total / students.length);
}
