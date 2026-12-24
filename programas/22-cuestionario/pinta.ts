import type { Accion, Estado, Pregunta } from "./tipos.ts";

type Haz = (accion: Accion) => void;

function parrafo(caja: Element, texto: string): void {
  const p = document.createElement("p");
  p.textContent = texto;
  caja.append(p);
}

function boton(caja: Element, texto: string, alPulsar: () => void): void {
  const b = document.createElement("button");
  b.textContent = texto;
  b.addEventListener("click", alPulsar);
  caja.append(b);
}

function laBuena(pregunta: Pregunta): string {
  return pregunta.tipo === "numero"
    ? String(pregunta.buena).replace(".", ",")
    : (pregunta.opciones[pregunta.buena] ?? "");
}

export function pinta(caja: Element, preguntas: Pregunta[], estado: Estado, haz: Haz): void {
  caja.replaceChildren();
  if (estado.fase === "final") {
    parrafo(caja, "Has acertado " + estado.aciertos + " de " + preguntas.length);
    boton(caja, "Otra vez", () => haz({ tipo: "otraVez" }));
    return;
  }
  const pregunta = preguntas[estado.numero];
  if (pregunta === undefined) return;
  parrafo(caja, estado.numero + 1 + ". " + pregunta.texto);
  if (estado.fase === "corregida") {
    parrafo(caja, estado.acierto ? "¡Bien!" : "No. Era: " + laBuena(pregunta));
    boton(caja, "Seguir", () => haz({ tipo: "sigue" }));
    return;
  }
  if (pregunta.tipo === "opciones") {
    for (const opcion of pregunta.opciones) {
      boton(caja, opcion, () => haz({ tipo: "responde", respuesta: opcion }));
    }
  } else {
    const casilla = document.createElement("input");
    casilla.setAttribute("aria-label", "Tu respuesta");
    caja.append(casilla);
    boton(caja, "Responder", () => haz({ tipo: "responde", respuesta: casilla.value }));
  }
}
