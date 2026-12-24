type Lista<T> = T extends unknown ? T[] : never;

const mezcla: Lista<string | number> = ["Ana", 9];
