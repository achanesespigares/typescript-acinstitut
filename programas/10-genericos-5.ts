type Respuesta<T> = { ok: true; valor: T } | { ok: false; motivo: string };

function leeNota(texto: string): Respuesta<number> {
  const n = Number(texto.replace(",", "."));
  if (Number.isNaN(n)) {
    return { ok: false, motivo: "No es un número" };
  }
  return { ok: true, valor: n };
}

const r = leeNota("7,5");
if (r.ok) {
  console.log(r.valor + 1);
} else {
  console.log(r.motivo);
}
