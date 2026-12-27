function first<T>(list: T[]): T | undefined {
  return list[0];
}

const a = first(["Ana", "Leo"]);
const b = first([9, 7, 10]);
const c = first([{ name: "Ana", grade: 9 }]);
console.log(a, b, c);
