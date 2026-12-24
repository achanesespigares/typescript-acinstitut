// Lo que afirman el texto y el solucionario del capítulo 12. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig --target es2022 comprobaciones/12.ts && node comprobaciones/12.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Plano<T> = { [K in keyof T]: T[K] };
function vale<_T extends true>(): void {}

type SinNada<T> = T extends null | undefined ? never : T;
type Solo<T, U> = T extends U ? T : never;
type Lista<T> = T extends unknown ? T[] : never;
type Entera<T> = [T] extends [unknown] ? T[] : never;
type Devuelve<F> = F extends (...datos: never[]) => infer R ? R : never;
// texto
vale<Igual<Solo<"a" | "b" | 1, string>, Extract<"a" | "b" | 1, string>>>(); vale<Igual<Entera<string | number>, (string | number)[]>>(); vale<Igual<Devuelve<(a: number, b: string) => boolean>, boolean>>();
const mezcla: Entera<string | number> = ["Ana", 9]; console.log("texto:", mezcla);
// 1
vale<Igual<SinNada<string | null>, string>>(); vale<Igual<SinNada<null>, never>>(); vale<Igual<SinNada<boolean>, boolean>>();
// 2
type Menos<T, U> = T extends U ? never : T;
vale<Igual<Menos<"S" | "M" | "L", "M">, "S" | "L">>(); vale<Igual<Menos<"S" | "M", "M">, Exclude<"S" | "M", "M">>>();
// 3
type Respuesta<T> = { ok: true; valor: T } | { ok: false; motivo: string };
type Valor<R> = R extends { ok: true; valor: infer X } ? X : never;
vale<Igual<Valor<Respuesta<number>>, number>>();
// 4
vale<Igual<Lista<boolean>, false[] | true[]>>();
// @ts-expect-error
const dos: Lista<boolean> = [true, false]; void dos;
