const PIEZAS = `
  <button class="atras">◀</button>
  <button class="sigue">Paso ▶</button>
  <pre></pre>
  <p></p>`;
function render({ model, el }) {
    const { codigo, pasos } = leeGrabacion(model.get("grabacion"));
    let k = 0;
    el.innerHTML = PIEZAS;
    const atras = busca(el, ".atras", HTMLButtonElement);
    const sigue = busca(el, ".sigue", HTMLButtonElement);
    const texto = busca(el, "pre", HTMLElement);
    const datos = busca(el, "p", HTMLElement);
    function pinta() {
        const paso = pasos[k];
        if (paso === undefined)
            return;
        const flecha = (i) => (i + 1 === paso.linea ? "▶ " : "  ");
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
function busca(el, selector, clase) {
    const cosa = el.querySelector(selector);
    if (!(cosa instanceof clase))
        throw new Error("No encuentro " + selector);
    return cosa;
}
function esFicha(dato) {
    return typeof dato === "object" && dato !== null && !Array.isArray(dato);
}
function esPaso(dato) {
    return esFicha(dato) && typeof dato["linea"] === "number" && esFicha(dato["datos"])
        && Object.values(dato["datos"]).every((v) => typeof v === "string");
}
function leeGrabacion(dato) {
    if (!esFicha(dato))
        throw new Error("La grabación no es una ficha");
    const { codigo, pasos } = dato;
    if (!Array.isArray(codigo) || !codigo.every((l) => typeof l === "string"))
        throw new Error("Falta el código");
    if (!Array.isArray(pasos) || !pasos.every(esPaso))
        throw new Error("Faltan los pasos");
    return { codigo, pasos };
}
export default { render };
