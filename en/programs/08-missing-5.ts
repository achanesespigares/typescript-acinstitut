type Student = { name: string; guardian?: string };

const leo: Student = { name: "Leo" };
const guardian = leo.guardian!;
console.log(guardian.toUpperCase());
