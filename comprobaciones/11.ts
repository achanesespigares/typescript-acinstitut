// Lo que afirman el texto y el solucionario del capítulo 11. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig --target es2022 comprobaciones/11.ts && node comprobaciones/11.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Plano<T> = { [K in keyof T]: T[K] };
function vale<_T extends true>(): void {}

type Alumno = { nombre: string; correo: string; nota: number };
function corrige(a: Alumno, c: Partial<Alumno>): Alumno { return { ...a, ...c }; }
const ana: Alumno = { nombre: "Ana", correo: "ana@centro.es", nota: 8 };
// @ts-expect-error
corrige(ana, { notas: 9 });
type Publico = Omit<Alumno, "correo">;
// @ts-expect-error
const mal: Publico = { nombre: "Ana", nota: 9, correo: "x" }; void mal;
const enLaWeb: Publico = ana; console.log("el correo sigue ahí:", JSON.stringify(enLaWeb));
type A2 = Alumno & { telefono: string };
vale<Igual<keyof Omit<A2, "correo">, "nombre" | "nota" | "telefono">>(); vale<Igual<keyof Pick<A2, "nombre" | "nota">, "nombre" | "nota">>();
// las que ya vienen hechas
vale<Igual<Required<{ a?: number }>, { a: number }>>(); vale<Igual<Readonly<{ a: number }>, { readonly a: number }>>(); vale<Igual<ReturnType<typeof corrige>, Alumno>>(); vale<Igual<NonNullable<string | null | undefined>, string>>();
// 1 y 2
type Libro = { titulo: string; autor: string; paginas: number; leido: boolean };
vale<Igual<Plano<Omit<Libro, "leido">>, { titulo: string; autor: string; paginas: number }>>(); vale<Igual<Pick<Libro, "titulo" | "autor">, { titulo: string; autor: string }>>();
vale<Igual<Libro["paginas"], number>>(); vale<Igual<keyof Libro, "titulo" | "autor" | "paginas" | "leido">>(); vale<Igual<Libro["titulo" | "leido"], string | boolean>>();
// 3
type Dia = "lunes" | "martes" | "miércoles" | "jueves" | "viernes";
type Horario = Record<Dia, string[]>;
// @ts-expect-error Property 'jueves' is missing
const h: Horario = { lunes: [], martes: [], miércoles: [], viernes: [] }; void h;
// 4
const PALOS = ["oros", "copas", "espadas", "bastos"] as const; type Palo = (typeof PALOS)[number]; vale<Igual<Palo, "oros" | "copas" | "espadas" | "bastos">>();
const SIN = ["oros", "copas"]; vale<Igual<(typeof SIN)[number], string>>(); void PALOS;
// 5
function con<T, K extends keyof T>(ficha: T, campo: K, valor: T[K]): T {
  return { ...ficha, [campo]: valor };
}
console.log("5:", con(ana, "nota", 10).nota, ana.nota);
// @ts-expect-error
con(ana, "nota", "diez");
