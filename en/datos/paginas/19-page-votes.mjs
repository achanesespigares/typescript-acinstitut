// Lo escribe herramientas/pagina.mjs a partir de programas/19-page/votes.ts
export const D = {"programa":"votes.ts","codigo":["import { find } from \"./find.ts\";","","const count = find(\"#count\", HTMLElement);","const button = find(\"#button\", HTMLButtonElement);","let votes = 0;","","function draw(): void {","  count.textContent = votes === 1 ? \"1 vote\" : votes + \" votes\";","}","","button.addEventListener(\"click\", () => {","  votes += 1;","  draw();","});","draw();"],"html":"<p id=\"count\"></p>\n<button id=\"button\">I like it</button>","estado":"votes"};
export function arranca(document, __p) {
function find                   (selector        , type             )    {
  const thing = document.querySelector(selector);
  if (!(thing instanceof type)) {
    throw new Error("Can't find " + selector);
  }
  return thing;
}


__p(3, () => votes);const count = find("#count", HTMLElement);
__p(4, () => votes);const button = find("#button", HTMLButtonElement);
__p(5, () => votes);let votes = 0;
function draw()       {
  __p(8, () => votes);count.textContent = votes === 1 ? "1 vote" : votes + " votes";
}
__p(11, () => votes);button.addEventListener("click", () => {
  __p(12, () => votes);votes += 1;
  __p(13, () => votes);draw();
});
__p(15, () => votes);draw();
}
