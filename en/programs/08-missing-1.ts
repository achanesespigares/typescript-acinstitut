type Student = { name: string; guardian?: string };

function notify(student: Student): string {
  return "To " + student.guardian.toUpperCase();
}
