type Student = { name: string; grade: number };

function average(students: Student[]): number {
  let total: number = 0;
  for (const student of students) {
    total += student.grade;
  }
  return total / students.length;
}

const students: Student[] = [{ name: "Ana", grade: 9 }, { name: "Leo", grade: 4 }];
console.log(average(students));
