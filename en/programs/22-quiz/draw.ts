import type { Action, State, Question } from "./types.ts";

type Act = (action: Action) => void;

function paragraph(box: Element, text: string): void {
  const p = document.createElement("p");
  p.textContent = text;
  box.append(p);
}

function button(box: Element, text: string, onClick: () => void): void {
  const b = document.createElement("button");
  b.textContent = text;
  b.addEventListener("click", onClick);
  box.append(b);
}

function rightOne(question: Question): string {
  return question.kind === "number"
    ? String(question.right)
    : (question.choices[question.right] ?? "");
}

export function draw(box: Element, questions: Question[], state: State, act: Act): void {
  box.replaceChildren();
  if (state.phase === "finished") {
    paragraph(box, "You got " + state.score + " out of " + questions.length);
    button(box, "Play again", () => act({ kind: "again" }));
    return;
  }
  const question = questions[state.number];
  if (question === undefined) return;
  paragraph(box, state.number + 1 + ". " + question.text);
  if (state.phase === "graded") {
    paragraph(box, state.correct ? "Right!" : "No. It was: " + rightOne(question));
    button(box, "Continue", () => act({ kind: "continue" }));
    return;
  }
  if (question.kind === "choices") {
    for (const choice of question.choices) {
      button(box, choice, () => act({ kind: "answer", answer: choice }));
    }
  } else {
    const field = document.createElement("input");
    field.setAttribute("aria-label", "Your answer");
    box.append(field);
    button(box, "Answer", () => act({ kind: "answer", answer: field.value }));
  }
}
