import { readFileSync, writeFileSync } from "node:fs";
import type { Recording, Step } from "./types.ts";

const steps: Step[] = [];
function look(line: number, values: Record<string, unknown>): void {
  const snapshot: Record<string, string> = {};
  for (const [name, value] of Object.entries(values)) {
    snapshot[name] = JSON.stringify(value);
  }
  steps.push({ line, values: snapshot });
}

let a = 48;
look(1, { a });
let b = 18;
look(2, { a, b });
while (b !== 0) {
  look(3, { a, b });
  const remainder = a % b;
  look(4, { a, b, remainder });
  a = b;
  look(5, { a, b, remainder });
  b = remainder;
  look(6, { a, b, remainder });
}
look(3, { a, b });
console.log(a);
look(8, { a, b });

const code = readFileSync("gcd.ts", "utf8").trimEnd().split("\n");
const recording: Recording = { code, steps };
writeFileSync("recording.json", JSON.stringify(recording));
