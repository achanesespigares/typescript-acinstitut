// Lo escribe herramientas/pagina.mjs a partir de programas/23-visualizador/visualizador.mts
export const D = {"programa":"visualizador.mts","codigo":["import type { Grabacion, Paso } from \"./tipos.ts\";","","type Modelo = { get(nombre: string): unknown };","","const PIEZAS = `","  <button class=\"atras\">◀</button>","  <button class=\"sigue\">Paso ▶</button>","  <pre></pre>","  <p></p>`;","","function render({ model, el }: { model: Modelo; el: HTMLElement }): void {","  const { codigo, pasos } = leeGrabacion(model.get(\"grabacion\"));","  let k = 0;","","  el.innerHTML = PIEZAS;","  const atras = busca(el, \".atras\", HTMLButtonElement);","  const sigue = busca(el, \".sigue\", HTMLButtonElement);","  const texto = busca(el, \"pre\", HTMLElement);","  const datos = busca(el, \"p\", HTMLElement);","","  function pinta(): void {","    const paso = pasos[k];","    if (paso === undefined) return;","    const flecha = (i: number) => (i + 1 === paso.linea ? \"▶ \" : \"  \");","    texto.textContent = codigo.map((l, i) => flecha(i) + l).join(\"\\n\");","    const parejas = Object.entries(paso.datos);","    datos.textContent = parejas.map(([n, v]) => n + \" = \" + v).join(\" · \");","    atras.disabled = k === 0;","    sigue.disabled = k === pasos.length - 1;","  }","","  atras.addEventListener(\"click\", () => {","    k -= 1;","    pinta();","  });","  sigue.addEventListener(\"click\", () => {","    k += 1;","    pinta();","  });","  pinta();","}","","function busca<T extends Element>(el: Element, selector: string, clase: new () => T): T {","  const cosa = el.querySelector(selector);","  if (!(cosa instanceof clase)) throw new Error(\"No encuentro \" + selector);","  return cosa;","}","","function esFicha(dato: unknown): dato is Record<string, unknown> {","  return typeof dato === \"object\" && dato !== null && !Array.isArray(dato);","}","","function esPaso(dato: unknown): dato is Paso {","  return esFicha(dato) && typeof dato[\"linea\"] === \"number\" && esFicha(dato[\"datos\"])","    && Object.values(dato[\"datos\"]).every((v) => typeof v === \"string\");","}","","function leeGrabacion(dato: unknown): Grabacion {","  if (!esFicha(dato)) throw new Error(\"La grabación no es una ficha\");","  const { codigo, pasos } = dato;","  if (!Array.isArray(codigo) || !codigo.every((l) => typeof l === \"string\")) throw new Error(\"Falta el código\");","  if (!Array.isArray(pasos) || !pasos.every(esPaso)) throw new Error(\"Faltan los pasos\");","  return { codigo, pasos };","}","","export default { render };"],"html":"<div id=\"mini\"></div>","estado":"k"};
export function arranca(document, __p) {
__p(5, () => k);const PIEZAS = `
  <button class="atras">◀</button>
  <button class="sigue">Paso ▶</button>
  <pre></pre>
  <p></p>`;
function render({ model, el }                                    )       {
  __p(12, () => k);const { codigo, pasos } = leeGrabacion(model.get("grabacion"));
  __p(13, () => k);let k = 0;
  __p(15, () => k);el.innerHTML = PIEZAS;
  __p(16, () => k);const atras = busca(el, ".atras", HTMLButtonElement);
  __p(17, () => k);const sigue = busca(el, ".sigue", HTMLButtonElement);
  __p(18, () => k);const texto = busca(el, "pre", HTMLElement);
  __p(19, () => k);const datos = busca(el, "p", HTMLElement);
  function pinta()       {
    __p(22, () => k);const paso = pasos[k];
    __p(23, () => k);if (paso === undefined) return;
    __p(24, () => k);const flecha = (i        ) => (i + 1 === paso.linea ? "▶ " : "  ");
    __p(25, () => k);texto.textContent = codigo.map((l, i) => flecha(i) + l).join("\n");
    __p(26, () => k);const parejas = Object.entries(paso.datos);
    __p(27, () => k);datos.textContent = parejas.map(([n, v]) => n + " = " + v).join(" · ");
    __p(28, () => k);atras.disabled = k === 0;
    __p(29, () => k);sigue.disabled = k === pasos.length - 1;
  }
  __p(32, () => k);atras.addEventListener("click", () => {
    __p(33, () => k);k -= 1;
    __p(34, () => k);pinta();
  });
  __p(36, () => k);sigue.addEventListener("click", () => {
    __p(37, () => k);k += 1;
    __p(38, () => k);pinta();
  });
  __p(40, () => k);pinta();
}
function busca                   (el         , selector        , clase             )    {
  __p(44, () => k);const cosa = el.querySelector(selector);
  __p(45, () => k);if (!(cosa instanceof clase)) throw new Error("No encuentro " + selector);
  __p(46, () => k);return cosa;
}
function esFicha(dato         )                                  {
  __p(50, () => k);return typeof dato === "object" && dato !== null && !Array.isArray(dato);
}
function esPaso(dato         )               {
  __p(54, () => k);return esFicha(dato) && typeof dato["linea"] === "number" && esFicha(dato["datos"])
    && Object.values(dato["datos"]).every((v) => typeof v === "string");
}
function leeGrabacion(dato         )            {
  __p(59, () => k);if (!esFicha(dato)) throw new Error("La grabación no es una ficha");
  __p(60, () => k);const { codigo, pasos } = dato;
  __p(61, () => k);if (!Array.isArray(codigo) || !codigo.every((l) => typeof l === "string")) throw new Error("Falta el código");
  __p(62, () => k);if (!Array.isArray(pasos) || !pasos.every(esPaso)) throw new Error("Faltan los pasos");
  __p(63, () => k);return { codigo, pasos };
}
render({ model: { get: () => ({"codigo":["let a = 48;","let b = 18;","while (b !== 0) {","  const resto = a % b;","  a = b;","  b = resto;","}","console.log(a);"],"pasos":[{"linea":1,"datos":{"a":"48"}},{"linea":2,"datos":{"a":"48","b":"18"}},{"linea":3,"datos":{"a":"48","b":"18"}},{"linea":4,"datos":{"a":"48","b":"18","resto":"12"}},{"linea":5,"datos":{"a":"18","b":"18","resto":"12"}},{"linea":6,"datos":{"a":"18","b":"12","resto":"12"}},{"linea":3,"datos":{"a":"18","b":"12"}},{"linea":4,"datos":{"a":"18","b":"12","resto":"6"}},{"linea":5,"datos":{"a":"12","b":"12","resto":"6"}},{"linea":6,"datos":{"a":"12","b":"6","resto":"6"}},{"linea":3,"datos":{"a":"12","b":"6"}},{"linea":4,"datos":{"a":"12","b":"6","resto":"0"}},{"linea":5,"datos":{"a":"6","b":"6","resto":"0"}},{"linea":6,"datos":{"a":"6","b":"0","resto":"0"}},{"linea":3,"datos":{"a":"6","b":"0"}},{"linea":8,"datos":{"a":"6","b":"0"}}]}) }, el: document.querySelector("#mini") });
}
