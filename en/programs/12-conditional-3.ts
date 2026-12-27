type Inside<T> = T extends (infer X)[] ? X : T;

type A = Inside<string[]>;
type B = Inside<number[][]>;
type C = Inside<boolean>;

const a: A = "some text";
const b: B = [1, 2];
const c: C = true;
console.log(a, b, c);
