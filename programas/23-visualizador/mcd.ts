let a = 48;
let b = 18;
while (b !== 0) {
  const resto = a % b;
  a = b;
  b = resto;
}
console.log(a);
