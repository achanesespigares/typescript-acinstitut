import { busca } from "./busca.ts";
import { EMPIEZA, siguiente } from "./juego.ts";
import { pinta } from "./pinta.ts";
import { leePreguntas } from "./preguntas.ts";
import type { Accion } from "./tipos.ts";

const caja = busca("#cuestionario", HTMLElement);

async function arranca(): Promise<void> {
  const respuesta = await fetch("preguntas.json");
  const preguntas = leePreguntas(await respuesta.json());
  let estado = EMPIEZA;

  function haz(accion: Accion): void {
    estado = siguiente(preguntas, estado, accion);
    pinta(caja, preguntas, estado, haz);
    caja.querySelector<HTMLElement>("input, button")?.focus();
  }
  pinta(caja, preguntas, estado, haz);
}

arranca().catch((error: unknown) => {
  caja.textContent = "No se han podido cargar las preguntas.";
  console.error(error);
});
