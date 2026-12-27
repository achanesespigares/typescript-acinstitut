type Game = {
  player: string;
  points: number;
  score: (n: number) => void;
  finish: () => void;
};
type DataOnly<T> = {
  [K in keyof T as T[K] extends (...args: never[]) => unknown ? never : K]: T[K];
};

const saved: DataOnly<Game> = { player: "Ana", points: 120 };
console.log(JSON.stringify(saved));
