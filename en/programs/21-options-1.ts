function greet(name) {
  return "Hello, " + name;
}

function first(grades: number[]): number {
  return grades[0];
}

function price(size: string) {
  const vat = 21;
  if (size === "L") {
    return 12;
  }
}

type Card = { name: string; nickname?: string };
const ana: Card = { name: "Ana", nickname: undefined };
const guardian: string = null;

console.log(greet(ana.name), first([]), price("S"), guardian);
