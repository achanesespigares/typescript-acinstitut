import { currency } from "./menu.ts";

const ending = " " + currency;

export function price(n: number): string {
  return n + ending;
}
