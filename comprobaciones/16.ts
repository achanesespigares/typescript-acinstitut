// Lo que afirman el texto y el solucionario del capítulo 16. Lo que «no compila» lleva @ts-expect-error: si compilara, tsc protestaría.
//   npx tsc --noEmit --strict --ignoreConfig --target es2024 --lib es2024,dom comprobaciones/16.ts && node comprobaciones/16.ts
type Igual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
function vale<_T extends true>(): void {}

function pide(quien: string, tarda: number): Promise<number> {
  return new Promise((listo, mal) => { setTimeout(() => (quien === "Leo" ? mal(new Error("Leo")) : listo(9)), tarda); });
}
type Pedido = { producto: string }; declare function esPedido(x: unknown): x is Pedido;
async function pidePedido(url: string): Promise<Pedido> {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error("El servidor ha contestado " + respuesta.status);
  }
  const dato: unknown = await respuesta.json();
  if (!esPedido(dato)) {
    throw new Error("Eso no es un pedido");
  }
  return dato;
}
void pidePedido;
const a = (ms: number): Promise<void> => new Promise((l) => { setTimeout(l, ms); });
const mide = async (f: () => Promise<unknown>): Promise<string> => { const t = performance.now(); await f(); return String(Math.round((performance.now() - t) / 100) * 100); };
// 3
const p3 = Promise.all([pide("Ana", 1), pide("Eva", 1)]); vale<Igual<typeof p3, Promise<[number, number]>>>();
// 4
async function hayClase(dia: string): Promise<boolean> {
  return dia !== "domingo";
}
async function avisa(): Promise<void> {
  const hay = hayClase("domingo");
  // @ts-expect-error TS2801
  console.log("4:", hay ? "Hay clase" : "No hay clase", "|", (await hayClase("domingo")) ? "Hay clase" : "No hay clase");
}
// 5
function conTope<T>(promesa: Promise<T>, ms: number): Promise<T> {
  const tope = new Promise<never>((_, mal) => {
    setTimeout(() => mal(new Error("Ha tardado demasiado")), ms);
  });
  return Promise.race([promesa, tope]);
}
async function todo(): Promise<void> {
  const r = await Promise.allSettled([pide("Ana", 30), pide("Leo", 10)]);
  for (const x of r) {
    if (x.status === "fulfilled") {
      console.log(x.value);
    } else {
      console.log("Falló");
    }
  }
  console.log("1:", await mide(async () => { await a(200); await a(300); }), await mide(() => Promise.all([a(200), a(300)])));
  await avisa();
  console.log("5:", await conTope(pide("Ana", 10), 100), await conTope(pide("Ana", 100), 10).catch((e: Error) => e.message));
}
void todo();
