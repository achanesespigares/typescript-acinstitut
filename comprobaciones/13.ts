// Lo que afirman el texto y el solucionario del capítulo 13. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig --target es2022 comprobaciones/13.ts && node comprobaciones/13.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Plano<T> = { [K in keyof T]: T[K] };
function vale<_T extends true>(): void {}

type Alumno = { nombre: string; correo: string; nota: number };
type Opcional<T> = { [K in keyof T]?: T[K] }; vale<Igual<Opcional<Alumno>, Partial<Alumno>>>();
// texto · sin Number() no compila
type Formulario<T> = { [K in keyof T]: string };
// @ts-expect-error
const lee = (f: Formulario<Alumno>): Alumno => ({ nombre: f.nombre, correo: f.correo, nota: f.nota }); void lee;
type Suelto<T> = { -readonly [K in keyof T]: T[K] }; vale<Igual<Suelto<{ readonly a: number }>, { a: number }>>();
type Fijo<T> = { readonly [K in keyof T]: T[K] }; vale<Igual<Fijo<Alumno>, Readonly<Alumno>>>();
// 1
type Punto = { x: number; y: number };
vale<Igual<{ [K in keyof Punto]: string }, { x: string; y: string }>>(); vale<Igual<{ [K in keyof Punto]?: Punto[K] }, { x?: number; y?: number }>>();
// 2
type SiNo<T> = { [K in keyof T]: boolean }; vale<Igual<SiNo<Punto>, { x: boolean; y: boolean }>>();
// 3
type Completo<T> = { [K in keyof T]-?: T[K] }; vale<Igual<Completo<{ nombre: string; tutor?: string }>, { nombre: string; tutor: string }>>();
// 4
type Elige<T, K extends keyof T> = { [C in K]: T[C] }; vale<Igual<Elige<Alumno, "nota">, Pick<Alumno, "nota">>>(); vale<Igual<Elige<Alumno, "nota">, { nota: number }>>();
// 5
type Numeros<T> = { [K in keyof T as T[K] extends number ? K : never]: T[K] }; vale<Igual<Numeros<Alumno>, { nota: number }>>();
console.log("los tipos del capítulo 13 cuadran");
