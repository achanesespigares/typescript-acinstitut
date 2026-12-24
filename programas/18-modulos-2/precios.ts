import { moneda } from "./menu.ts";

const final = " " + moneda;

export function precio(n: number): string {
  return n + final;
}
