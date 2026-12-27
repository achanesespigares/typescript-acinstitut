import type { Student } from "./grades.ts";
import { round } from "./numbers.ts";
console.log("Preparing texts.ts");

export function line(student: Student): string {
  return student.name + ": " + round(student.grade);
}
