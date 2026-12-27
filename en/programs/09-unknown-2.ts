function describe(data: unknown): string {
  if (typeof data === "string") {
    return "A string with " + data.length + " letters";
  }
  if (typeof data === "number") {
    return "A number: " + data.toFixed(1);
  }
  return "No idea what it is";
}

console.log(describe("Ana"));
console.log(describe(17));
console.log(describe([1, 2]));
