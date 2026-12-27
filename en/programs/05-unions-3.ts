function position(names: string[], wanted: string): number | undefined {
  for (let i = 0; i < names.length; i++) {
    if (names[i] === wanted) {
      return i;
    }
  }
  return undefined;
}

const where = position(["Ana", "Leo"], "Leo");
if (where !== undefined) {
  console.log("Position", where + 1);
}
