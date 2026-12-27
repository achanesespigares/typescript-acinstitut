type Student = { name: string; guardian?: string };

function notify(student: Student): string {
  if (student.guardian === undefined) {
    return "To the family of " + student.name;
  }
  return "To " + student.guardian;
}

console.log(notify({ name: "Ana", guardian: "Marta" }));
console.log(notify({ name: "Leo" }));
