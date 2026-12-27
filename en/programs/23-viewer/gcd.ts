let a = 48;
let b = 18;
while (b !== 0) {
  const remainder = a % b;
  a = b;
  b = remainder;
}
console.log(a);
