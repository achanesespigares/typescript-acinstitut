const text = '{ "name": "Ana", "grade": "9" }';
const ana = JSON.parse(text) as { name: string; grade?: number };
const grade: number = ana.grade!;
console.log(grade + 1);
