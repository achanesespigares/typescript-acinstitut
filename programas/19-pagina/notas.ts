import { busca } from "./busca.ts";
import { leeNota } from "./leeNota.ts";

type Estado = { notas: number[]; aviso: string };
let estado: Estado = { notas: [], aviso: "" };

const formulario = busca("#formulario", HTMLFormElement);
const casilla = busca("#casilla", HTMLInputElement);
const lista = busca("#lista", HTMLElement);
const media = busca("#media", HTMLElement);
const aviso = busca("#aviso", HTMLElement);

function pinta(): void {
  const suma = estado.notas.reduce((s, n) => s + n, 0);
  lista.textContent = estado.notas.join(" · ");
  media.textContent = estado.notas.length === 0 ? "Aún no hay notas" : "Media: " + (suma / estado.notas.length).toFixed(1);
  aviso.textContent = estado.aviso;
}

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  const n = leeNota(casilla.value);
  if (n === undefined) {
    estado = { ...estado, aviso: "Escribe un número del 0 al 10" };
  } else {
    estado = { notas: [...estado.notas, n], aviso: "" };
    casilla.value = "";
  }
  pinta();
});
pinta();
