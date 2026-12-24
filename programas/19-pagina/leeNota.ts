export function leeNota(texto: string): number | undefined {
  if (texto.trim() === "") {
    return undefined;
  }
  const n = Number(texto.replace(",", "."));
  return n >= 0 && n <= 10 ? n : undefined;
}
