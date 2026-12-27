function howMany(to: string | string[] | null): number {
  if (to === null) {
    return 0;
  }
  if (Array.isArray(to)) {
    return to.length;
  }
  return 1;
}

console.log(howMany(["Ana", "Leo"]));
console.log(howMany("Ana"));
