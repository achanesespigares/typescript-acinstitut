import { find } from "./find.ts";
import { START, next } from "./game.ts";
import { draw } from "./draw.ts";
import { readQuestions } from "./questions.ts";
import type { Action } from "./types.ts";

const box = find("#quiz", HTMLElement);

async function start(): Promise<void> {
  const response = await fetch("questions.json");
  const questions = readQuestions(await response.json());
  let state = START;

  function act(action: Action): void {
    state = next(questions, state, action);
    draw(box, questions, state, act);
    box.querySelector<HTMLElement>("input, button")?.focus();
  }
  draw(box, questions, state, act);
}

start().catch((error: unknown) => {
  box.textContent = "The questions could not be loaded.";
  console.error(error);
});
