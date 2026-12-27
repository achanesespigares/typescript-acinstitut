type Student = { name: string; grade: number };

const students: Student[] = [
  { name: "Ana", grade: 9 },
  { name: "Leo", grade: 4 },
];
for (const student of students) {
  if (student.grade < 5) {
    console.log("Review with", student.name);
  }
}
