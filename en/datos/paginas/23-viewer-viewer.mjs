// Lo escribe herramientas/pagina.mjs a partir de programas/23-viewer/viewer.mts
export const D = {"programa":"viewer.mts","codigo":["import type { Recording, Step } from \"./types.ts\";","","type Model = { get(name: string): unknown };","","const PIECES = `","  <button class=\"back\">◀</button>","  <button class=\"next\">Step ▶</button>","  <pre></pre>","  <p></p>`;","","function render({ model, el }: { model: Model; el: HTMLElement }): void {","  const { code, steps } = readRecording(model.get(\"recording\"));","  let k = 0;","","  el.innerHTML = PIECES;","  const back = find(el, \".back\", HTMLButtonElement);","  const next = find(el, \".next\", HTMLButtonElement);","  const text = find(el, \"pre\", HTMLElement);","  const values = find(el, \"p\", HTMLElement);","","  function draw(): void {","    const step = steps[k];","    if (step === undefined) return;","    const arrow = (i: number) => (i + 1 === step.line ? \"▶ \" : \"  \");","    text.textContent = code.map((l, i) => arrow(i) + l).join(\"\\n\");","    const pairs = Object.entries(step.values);","    values.textContent = pairs.map(([n, v]) => n + \" = \" + v).join(\" · \");","    back.disabled = k === 0;","    next.disabled = k === steps.length - 1;","  }","","  back.addEventListener(\"click\", () => {","    k -= 1;","    draw();","  });","  next.addEventListener(\"click\", () => {","    k += 1;","    draw();","  });","  draw();","}","","function find<T extends Element>(el: Element, selector: string, type: new () => T): T {","  const thing = el.querySelector(selector);","  if (!(thing instanceof type)) throw new Error(\"Can't find \" + selector);","  return thing;","}","","function isCard(data: unknown): data is Record<string, unknown> {","  return typeof data === \"object\" && data !== null && !Array.isArray(data);","}","","function isStep(data: unknown): data is Step {","  return isCard(data) && typeof data[\"line\"] === \"number\" && isCard(data[\"values\"])","    && Object.values(data[\"values\"]).every((v) => typeof v === \"string\");","}","","function readRecording(data: unknown): Recording {","  if (!isCard(data)) throw new Error(\"The recording is not a card\");","  const { code, steps } = data;","  if (!Array.isArray(code) || !code.every((l) => typeof l === \"string\")) throw new Error(\"The code is missing\");","  if (!Array.isArray(steps) || !steps.every(isStep)) throw new Error(\"The steps are missing\");","  return { code, steps };","}","","export default { render };"],"html":"<div id=\"mini\"></div>","estado":"k"};
export function arranca(document, __p) {
__p(5, () => k);const PIECES = `
  <button class="back">◀</button>
  <button class="next">Step ▶</button>
  <pre></pre>
  <p></p>`;
function render({ model, el }                                   )       {
  __p(12, () => k);const { code, steps } = readRecording(model.get("recording"));
  __p(13, () => k);let k = 0;
  __p(15, () => k);el.innerHTML = PIECES;
  __p(16, () => k);const back = find(el, ".back", HTMLButtonElement);
  __p(17, () => k);const next = find(el, ".next", HTMLButtonElement);
  __p(18, () => k);const text = find(el, "pre", HTMLElement);
  __p(19, () => k);const values = find(el, "p", HTMLElement);
  function draw()       {
    __p(22, () => k);const step = steps[k];
    __p(23, () => k);if (step === undefined) return;
    __p(24, () => k);const arrow = (i        ) => (i + 1 === step.line ? "▶ " : "  ");
    __p(25, () => k);text.textContent = code.map((l, i) => arrow(i) + l).join("\n");
    __p(26, () => k);const pairs = Object.entries(step.values);
    __p(27, () => k);values.textContent = pairs.map(([n, v]) => n + " = " + v).join(" · ");
    __p(28, () => k);back.disabled = k === 0;
    __p(29, () => k);next.disabled = k === steps.length - 1;
  }
  __p(32, () => k);back.addEventListener("click", () => {
    __p(33, () => k);k -= 1;
    __p(34, () => k);draw();
  });
  __p(36, () => k);next.addEventListener("click", () => {
    __p(37, () => k);k += 1;
    __p(38, () => k);draw();
  });
  __p(40, () => k);draw();
}
function find                   (el         , selector        , type             )    {
  __p(44, () => k);const thing = el.querySelector(selector);
  __p(45, () => k);if (!(thing instanceof type)) throw new Error("Can't find " + selector);
  __p(46, () => k);return thing;
}
function isCard(data         )                                  {
  __p(50, () => k);return typeof data === "object" && data !== null && !Array.isArray(data);
}
function isStep(data         )               {
  __p(54, () => k);return isCard(data) && typeof data["line"] === "number" && isCard(data["values"])
    && Object.values(data["values"]).every((v) => typeof v === "string");
}
function readRecording(data         )            {
  __p(59, () => k);if (!isCard(data)) throw new Error("The recording is not a card");
  __p(60, () => k);const { code, steps } = data;
  __p(61, () => k);if (!Array.isArray(code) || !code.every((l) => typeof l === "string")) throw new Error("The code is missing");
  __p(62, () => k);if (!Array.isArray(steps) || !steps.every(isStep)) throw new Error("The steps are missing");
  __p(63, () => k);return { code, steps };
}
render({ model: { get: () => ({"code":["let a = 48;","let b = 18;","while (b !== 0) {","  const remainder = a % b;","  a = b;","  b = remainder;","}","console.log(a);"],"steps":[{"line":1,"values":{"a":"48"}},{"line":2,"values":{"a":"48","b":"18"}},{"line":3,"values":{"a":"48","b":"18"}},{"line":4,"values":{"a":"48","b":"18","remainder":"12"}},{"line":5,"values":{"a":"18","b":"18","remainder":"12"}},{"line":6,"values":{"a":"18","b":"12","remainder":"12"}},{"line":3,"values":{"a":"18","b":"12"}},{"line":4,"values":{"a":"18","b":"12","remainder":"6"}},{"line":5,"values":{"a":"12","b":"12","remainder":"6"}},{"line":6,"values":{"a":"12","b":"6","remainder":"6"}},{"line":3,"values":{"a":"12","b":"6"}},{"line":4,"values":{"a":"12","b":"6","remainder":"0"}},{"line":5,"values":{"a":"6","b":"6","remainder":"0"}},{"line":6,"values":{"a":"6","b":"0","remainder":"0"}},{"line":3,"values":{"a":"6","b":"0"}},{"line":8,"values":{"a":"6","b":"0"}}]}) }, el: document.querySelector("#mini") });
}
