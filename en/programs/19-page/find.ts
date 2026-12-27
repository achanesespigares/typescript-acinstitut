export function find<T extends Element>(selector: string, type: new () => T): T {
  const thing = document.querySelector(selector);
  if (!(thing instanceof type)) {
    throw new Error("Can't find " + selector);
  }
  return thing;
}
