const SIZES = ["S", "M", "L"] as const;
type Size = (typeof SIZES)[number];

function isSize(text: string): boolean {
  return SIZES.some((s) => s === text);
}

const mine: Size = "M";
console.log(mine, isSize("M"), isSize("XL"));
