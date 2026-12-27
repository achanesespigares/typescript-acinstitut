function position(names: string[], wanted: string): number {
  for (let i = 0; i < names.length; i++) {
    if (names[i] === wanted) {
      return i;
    }
  }
}

console.log(position(["Ana", "Leo"], "Eva"));
