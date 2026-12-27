import { find } from "./find.ts";
import { readGrade } from "./readGrade.ts";

type State = { grades: number[]; notice: string };
let state: State = { grades: [], notice: "" };

const form = find("#form", HTMLFormElement);
const box = find("#box", HTMLInputElement);
const list = find("#list", HTMLElement);
const average = find("#average", HTMLElement);
const notice = find("#notice", HTMLElement);

function draw(): void {
  const total = state.grades.reduce((t, n) => t + n, 0);
  list.textContent = state.grades.join(" · ");
  average.textContent = state.grades.length === 0 ? "No grades yet" : "Average: " + (total / state.grades.length).toFixed(1);
  notice.textContent = state.notice;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const n = readGrade(box.value);
  if (n === undefined) {
    state = { ...state, notice: "Type a number from 0 to 10" };
  } else {
    state = { grades: [...state.grades, n], notice: "" };
    box.value = "";
  }
  draw();
});
draw();
