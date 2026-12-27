function stock(units: number | undefined): string {
  if (units !== undefined) {
    return "Units left: " + units;
  }
  return "We don't know";
}

console.log(stock(3));
console.log(stock(undefined));
console.log(stock(0));
