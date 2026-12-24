import type { Grabacion, Paso } from "./tipos.ts";

type Modelo = { get(nombre: string): unknown };

const PIEZAS = `
  <button class="atras">◀</button>
  <button class="sigue">Paso ▶</button>
  <pre></pre>
  <p></p>`;

function render({ model, el }: { model: Modelo; el: HTMLElement }): void {
  const { codigo, pasos } = leeGrabacion(model.get("grabacion"));
  let k = 0;

  el.innerHTML = PIEZAS;
  const atras = busca(el, ".atras", HTMLButtonElement);
  const sigue = busca(el, ".sigue", HTMLButtonElement);
  const texto = busca(el, "pre", HTMLElement);
  const datos = busca(el, "p", HTMLElement);

  function pinta(): void {
    const paso = pasos[k];
    if (paso === undefined) return;
    const flecha = (i: number) => (i + 1 === paso.linea ? "▶ " : "  ");
    texto.textContent = codigo.map((l, i) => flecha(i) + l).join("\n");
    const parejas = Object.entries(paso.datos);
    datos.textContent = parejas.map(([n, v]) => n + " = " + v).join(" · ");
    atras.disabled = k === 0;
    sigue.disabled = k === pasos.length - 1;
  }

  atras.addEventListener("click", () => {
    k -= 1;
    pinta();
  });
  sigue.addEventListener("click", () => {
    k += 1;
    pinta();
  });
  pinta();
}

function busca<T extends Element>(el: Element, selector: string, clase: new () => T): T {
  const cosa = el.querySelector(selector);
  if (!(cosa instanceof clase)) throw new Error("No encuentro " + selector);
  return cosa;
}

function esFicha(dato: unknown): dato is Record<string, unknown> {
  return typeof dato === "object" && dato !== null && !Array.isArray(dato);
}

function esPaso(dato: unknown): dato is Paso {
  return esFicha(dato) && typeof dato["linea"] === "number" && esFicha(dato["datos"])
    && Object.values(dato["datos"]).every((v) => typeof v === "string");
}

function leeGrabacion(dato: unknown): Grabacion {
  if (!esFicha(dato)) throw new Error("La grabación no es una ficha");
  const { codigo, pasos } = dato;
  if (!Array.isArray(codigo) || !codigo.every((l) => typeof l === "string")) throw new Error("Falta el código");
  if (!Array.isArray(pasos) || !pasos.every(esPaso)) throw new Error("Faltan los pasos");
  return { codigo, pasos };
}

export default { render };
