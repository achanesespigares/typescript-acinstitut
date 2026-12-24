// Lo escribe herramientas/pagina.mjs a partir de programas/19-pagina/notas.ts
export const D = {"programa":"notas.ts","codigo":["import { busca } from \"./busca.ts\";","import { leeNota } from \"./leeNota.ts\";","","type Estado = { notas: number[]; aviso: string };","let estado: Estado = { notas: [], aviso: \"\" };","","const formulario = busca(\"#formulario\", HTMLFormElement);","const casilla = busca(\"#casilla\", HTMLInputElement);","const lista = busca(\"#lista\", HTMLElement);","const media = busca(\"#media\", HTMLElement);","const aviso = busca(\"#aviso\", HTMLElement);","","function pinta(): void {","  const suma = estado.notas.reduce((s, n) => s + n, 0);","  lista.textContent = estado.notas.join(\" · \");","  media.textContent = estado.notas.length === 0 ? \"Aún no hay notas\" : \"Media: \" + (suma / estado.notas.length).toFixed(1);","  aviso.textContent = estado.aviso;","}","","formulario.addEventListener(\"submit\", (e) => {","  e.preventDefault();","  const n = leeNota(casilla.value);","  if (n === undefined) {","    estado = { ...estado, aviso: \"Escribe un número del 0 al 10\" };","  } else {","    estado = { notas: [...estado.notas, n], aviso: \"\" };","    casilla.value = \"\";","  }","  pinta();","});","pinta();"],"html":"<form id=\"formulario\">\n  <label for=\"casilla\">Nota</label>\n  <input id=\"casilla\" autocomplete=\"off\">\n  <button>Añadir</button>\n</form>\n<p id=\"aviso\"></p>\n<p id=\"lista\"></p>\n<p id=\"media\"></p>","estado":"estado"};
export function arranca(document, __p) {
function busca                   (selector        , clase             )    {
  const cosa = document.querySelector(selector);
  if (!(cosa instanceof clase)) {
    throw new Error("No encuentro " + selector);
  }
  return cosa;
}

       function leeNota(texto        )                     {
  if (texto.trim() === "") {
    return undefined;
  }
  const n = Number(texto.replace(",", "."));
  return n >= 0 && n <= 10 ? n : undefined;
}


__p(5, () => estado);let estado         = { notas: [], aviso: "" };
__p(7, () => estado);const formulario = busca("#formulario", HTMLFormElement);
__p(8, () => estado);const casilla = busca("#casilla", HTMLInputElement);
__p(9, () => estado);const lista = busca("#lista", HTMLElement);
__p(10, () => estado);const media = busca("#media", HTMLElement);
__p(11, () => estado);const aviso = busca("#aviso", HTMLElement);
function pinta()       {
  __p(14, () => estado);const suma = estado.notas.reduce((s, n) => s + n, 0);
  __p(15, () => estado);lista.textContent = estado.notas.join(" · ");
  __p(16, () => estado);media.textContent = estado.notas.length === 0 ? "Aún no hay notas" : "Media: " + (suma / estado.notas.length).toFixed(1);
  __p(17, () => estado);aviso.textContent = estado.aviso;
}
__p(20, () => estado);formulario.addEventListener("submit", (e) => {
  __p(21, () => estado);e.preventDefault();
  __p(22, () => estado);const n = leeNota(casilla.value);
  __p(23, () => estado);if (n === undefined) {
    __p(24, () => estado);estado = { ...estado, aviso: "Escribe un número del 0 al 10" };
  } else {
    __p(26, () => estado);estado = { notas: [...estado.notas, n], aviso: "" };
    __p(27, () => estado);casilla.value = "";
  }
  __p(29, () => estado);pinta();
});
__p(31, () => estado);pinta();
}
