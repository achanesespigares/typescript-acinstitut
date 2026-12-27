function get<T, K extends keyof T>(card: T, field: K): T[K] {
  return card[field];
}

const ana = { name: "Ana", grade: 9, repeating: false };
const a = get(ana, "name");
const b = get(ana, "grade");
const c = get(ana, "repeating");
const d = get(ana, "age");
