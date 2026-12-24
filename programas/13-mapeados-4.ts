type Partida = {
  jugador: string;
  puntos: number;
  sube: (n: number) => void;
  acaba: () => void;
};
type SoloDatos<T> = {
  [K in keyof T as T[K] extends (...datos: never[]) => unknown ? never : K]: T[K];
};

const guardada: SoloDatos<Partida> = { jugador: "Ana", puntos: 120 };
console.log(JSON.stringify(guardada));
