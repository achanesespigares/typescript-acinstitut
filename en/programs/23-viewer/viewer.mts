import type { Recording, Step } from "./types.ts";

type Model = { get(name: string): unknown };

const PIECES = `
  <button class="back">◀</button>
  <button class="next">Step ▶</button>
  <pre></pre>
  <p></p>`;

function render({ model, el }: { model: Model; el: HTMLElement }): void {
  const { code, steps } = readRecording(model.get("recording"));
  let k = 0;

  el.innerHTML = PIECES;
  const back = find(el, ".back", HTMLButtonElement);
  const next = find(el, ".next", HTMLButtonElement);
  const text = find(el, "pre", HTMLElement);
  const values = find(el, "p", HTMLElement);

  function draw(): void {
    const step = steps[k];
    if (step === undefined) return;
    const arrow = (i: number) => (i + 1 === step.line ? "▶ " : "  ");
    text.textContent = code.map((l, i) => arrow(i) + l).join("\n");
    const pairs = Object.entries(step.values);
    values.textContent = pairs.map(([n, v]) => n + " = " + v).join(" · ");
    back.disabled = k === 0;
    next.disabled = k === steps.length - 1;
  }

  back.addEventListener("click", () => {
    k -= 1;
    draw();
  });
  next.addEventListener("click", () => {
    k += 1;
    draw();
  });
  draw();
}

function find<T extends Element>(el: Element, selector: string, type: new () => T): T {
  const thing = el.querySelector(selector);
  if (!(thing instanceof type)) throw new Error("Can't find " + selector);
  return thing;
}

function isCard(data: unknown): data is Record<string, unknown> {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}

function isStep(data: unknown): data is Step {
  return isCard(data) && typeof data["line"] === "number" && isCard(data["values"])
    && Object.values(data["values"]).every((v) => typeof v === "string");
}

function readRecording(data: unknown): Recording {
  if (!isCard(data)) throw new Error("The recording is not a card");
  const { code, steps } = data;
  if (!Array.isArray(code) || !code.every((l) => typeof l === "string")) throw new Error("The code is missing");
  if (!Array.isArray(steps) || !steps.every(isStep)) throw new Error("The steps are missing");
  return { code, steps };
}

export default { render };
