type SinNada<T> = T extends null | undefined ? never : T;

type Apodo = string | number | null | undefined;
type Seguro = SinNada<Apodo>;

const apodo: Seguro = "Pitu";
console.log(apodo);
