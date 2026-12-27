type List<T> = T extends unknown ? T[] : never;

const mix: List<string | number> = ["Ana", 9];
