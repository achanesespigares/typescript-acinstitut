import { readFileSync, writeFileSync } from "node:fs";
import type { Grabacion, Paso } from "./tipos.ts";

const pasos: Paso[] = [];
function mira(linea: number, datos: Record<string, unknown>): void {
  const foto: Record<string, string> = {};
  for (const [nombre, valor] of Object.entries(datos)) {
    foto[nombre] = JSON.stringify(valor);
  }
  pasos.push({ linea, datos: foto });
}

let a = 48;
mira(1, { a });
let b = 18;
mira(2, { a, b });
while (b !== 0) {
  mira(3, { a, b });
  const resto = a % b;
  mira(4, { a, b, resto });
  a = b;
  mira(5, { a, b, resto });
  b = resto;
  mira(6, { a, b, resto });
}
mira(3, { a, b });
console.log(a);
mira(8, { a, b });

const codigo = readFileSync("mcd.ts", "utf8").trimEnd().split("\n");
const grabacion: Grabacion = { codigo, pasos };
writeFileSync("grabacion.json", JSON.stringify(grabacion));
