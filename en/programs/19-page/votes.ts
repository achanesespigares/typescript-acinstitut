import { find } from "./find.ts";

const count = find("#count", HTMLElement);
const button = find("#button", HTMLButtonElement);
let votes = 0;

function draw(): void {
  count.textContent = votes === 1 ? "1 vote" : votes + " votes";
}

button.addEventListener("click", () => {
  votes += 1;
  draw();
});
draw();
