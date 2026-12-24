export function busca<T extends Element>(selector: string, clase: new () => T): T {
  const cosa = document.querySelector(selector);
  if (!(cosa instanceof clase)) {
    throw new Error("No encuentro " + selector);
  }
  return cosa;
}
