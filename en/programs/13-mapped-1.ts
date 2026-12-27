type Student = { name: string; email: string; grade: number };
type Optional<T> = { [K in keyof T]?: T[K] };

const change: Optional<Student> = { grade: 9 };
console.log(change);
