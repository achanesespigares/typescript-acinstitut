function primero<T>(lista: T[]): T | undefined {
  return lista[0];
}

const a = primero(["Ana", "Leo"]);
const b = primero([9, 7, 10]);
const c = primero([{ nombre: "Ana", nota: 9 }]);
console.log(a, b, c);
