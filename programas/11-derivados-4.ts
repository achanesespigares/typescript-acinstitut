const TALLAS = ["S", "M", "L"] as const;
type Talla = (typeof TALLAS)[number];

function esTalla(texto: string): boolean {
  return TALLAS.some((t) => t === texto);
}

const mia: Talla = "M";
console.log(mia, esTalla("M"), esTalla("XL"));
