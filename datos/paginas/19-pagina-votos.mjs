// Lo escribe herramientas/pagina.mjs a partir de programas/19-pagina/votos.ts
export const D = {"programa":"votos.ts","codigo":["import { busca } from \"./busca.ts\";","","const cuenta = busca(\"#cuenta\", HTMLElement);","const boton = busca(\"#boton\", HTMLButtonElement);","let votos = 0;","","function pinta(): void {","  cuenta.textContent = votos === 1 ? \"1 voto\" : votos + \" votos\";","}","","boton.addEventListener(\"click\", () => {","  votos += 1;","  pinta();","});","pinta();"],"html":"<p id=\"cuenta\"></p>\n<button id=\"boton\">Me gusta</button>","estado":"votos"};
export function arranca(document, __p) {
function busca                   (selector        , clase             )    {
  const cosa = document.querySelector(selector);
  if (!(cosa instanceof clase)) {
    throw new Error("No encuentro " + selector);
  }
  return cosa;
}


__p(3, () => votos);const cuenta = busca("#cuenta", HTMLElement);
__p(4, () => votos);const boton = busca("#boton", HTMLButtonElement);
__p(5, () => votos);let votos = 0;
function pinta()       {
  __p(8, () => votos);cuenta.textContent = votos === 1 ? "1 voto" : votos + " votos";
}
__p(11, () => votos);boton.addEventListener("click", () => {
  __p(12, () => votos);votos += 1;
  __p(13, () => votos);pinta();
});
__p(15, () => votos);pinta();
}
