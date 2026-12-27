type Something<T> = T extends null | undefined ? never : T;

type Nickname = string | number | null | undefined;
type Safe = Something<Nickname>;

const nickname: Safe = "Pitu";
console.log(nickname);
