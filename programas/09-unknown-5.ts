function lee(texto: string): string {
  try {
    const datos: unknown = JSON.parse(texto);
    return "Leído: " + typeof datos;
  } catch (e) {
    if (e instanceof Error) {
      return "No se entiende: " + e.name;
    }
    return "Algo raro";
  }
}

console.log(lee("[9, 7]"));
console.log(lee("[9, 7"));
