function sonTextos(dato) {
    return Array.isArray(dato) && dato.every((d) => typeof d === "string");
}
function leePregunta(dato, n) {
    const mal = (que) => new Error("Pregunta " + n + ": " + que);
    if (typeof dato !== "object" || dato === null)
        throw mal("no es una ficha");
    if (!("texto" in dato) || typeof dato.texto !== "string")
        throw mal("falta el texto");
    if (!("buena" in dato) || typeof dato.buena !== "number")
        throw mal("falta la buena");
    const { texto, buena } = dato;
    if (!("opciones" in dato))
        return { tipo: "numero", texto, buena };
    if (!sonTextos(dato.opciones))
        throw mal("las opciones tienen que ser textos");
    if (dato.opciones[buena] === undefined)
        throw mal("la buena no está en la lista");
    return { tipo: "opciones", texto, opciones: dato.opciones, buena };
}
export function leePreguntas(dato) {
    if (!Array.isArray(dato) || dato.length === 0)
        throw new Error("No hay ninguna pregunta");
    return dato.map((d, i) => leePregunta(d, i + 1));
}
