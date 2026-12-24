// Lo que afirman el texto y el solucionario del capítulo 17. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig --target es2024 --lib es2024,dom comprobaciones/17.ts && node comprobaciones/17.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function vale<_T extends true>(): void {}

const espera = (ms: number): Promise<void> => new Promise((l) => { setTimeout(l, ms); });
function cuenta(ms: number): void { const fin = Date.now() + ms; while (Date.now() < fin) {} }
function suelta(): Promise<void> {
  return new Promise((listo) => setTimeout(() => listo(), 0));
}
async function cuentaATrozos(): Promise<void> {
  for (let i = 0; i < 5; i++) {
    cuenta(100);
    await suelta();
  }
}
async function conMicro(): Promise<void> { for (let i = 0; i < 5; i++) { cuenta(100); await Promise.resolve(); } }
async function boton(f: () => Promise<void>): Promise<string> { const t = Date.now(); let v = 0; setTimeout(() => { v = Date.now() - t; }, 150); await f(); await espera(5); return v < 400 ? "atendido a tiempo" : "tarde"; }
async function todo(): Promise<void> {
  // 1
  console.log("1: A"); setTimeout(() => console.log("1: B"), 0); Promise.resolve().then(() => console.log("1: C")); console.log("1: D"); await espera(20);
  // 2
  setTimeout(() => console.log("2: el de 10"), 10); setTimeout(() => console.log("2: el de 0"), 0); await espera(40);
  setTimeout(() => console.log("2: primero"), 0); setTimeout(() => console.log("2: segundo"), 0); await espera(20);
  // texto · una microtarea que pone otra también va antes que la siguiente tarea
  setTimeout(() => console.log("tarea"), 0); queueMicrotask(() => { console.log("micro 1"); queueMicrotask(() => console.log("micro 2")); }); await espera(20);
  // 4
  console.log("4: a trozos,", await boton(cuentaATrozos)); console.log("4: con Promise.resolve,", await boton(conMicro));
}
vale<true>(); void todo();
