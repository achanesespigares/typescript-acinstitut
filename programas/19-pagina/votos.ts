import { busca } from "./busca.ts";

const cuenta = busca("#cuenta", HTMLElement);
const boton = busca("#boton", HTMLButtonElement);
let votos = 0;

function pinta(): void {
  cuenta.textContent = votos === 1 ? "1 voto" : votos + " votos";
}

boton.addEventListener("click", () => {
  votos += 1;
  pinta();
});
pinta();
