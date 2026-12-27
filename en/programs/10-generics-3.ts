function change<T, R>(list: T[], f: (x: T) => R): R[] {
  const result: R[] = [];
  for (const x of list) {
    result.push(f(x));
  }
  return result;
}

const letters = change(["Ana", "Leonor"], (n) => n.length);
const passed = change([9, 4, 7], (n) => n >= 5);
const texts = change([9, 4], (n) => "Got " + n);
console.log(letters, passed, texts);
