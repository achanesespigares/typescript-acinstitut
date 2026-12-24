type Dentro<T> = T extends (infer X)[] ? X : T;

type A = Dentro<string[]>;
type B = Dentro<number[][]>;
type C = Dentro<boolean>;

const a: A = "un texto";
const b: B = [1, 2];
const c: C = true;
console.log(a, b, c);
