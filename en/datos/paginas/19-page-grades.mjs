// Lo escribe herramientas/pagina.mjs a partir de programas/19-page/grades.ts
export const D = {"programa":"grades.ts","codigo":["import { find } from \"./find.ts\";","import { readGrade } from \"./readGrade.ts\";","","type State = { grades: number[]; notice: string };","let state: State = { grades: [], notice: \"\" };","","const form = find(\"#form\", HTMLFormElement);","const box = find(\"#box\", HTMLInputElement);","const list = find(\"#list\", HTMLElement);","const average = find(\"#average\", HTMLElement);","const notice = find(\"#notice\", HTMLElement);","","function draw(): void {","  const total = state.grades.reduce((t, n) => t + n, 0);","  list.textContent = state.grades.join(\" · \");","  average.textContent = state.grades.length === 0 ? \"No grades yet\" : \"Average: \" + (total / state.grades.length).toFixed(1);","  notice.textContent = state.notice;","}","","form.addEventListener(\"submit\", (e) => {","  e.preventDefault();","  const n = readGrade(box.value);","  if (n === undefined) {","    state = { ...state, notice: \"Type a number from 0 to 10\" };","  } else {","    state = { grades: [...state.grades, n], notice: \"\" };","    box.value = \"\";","  }","  draw();","});","draw();"],"html":"<form id=\"form\">\n  <label for=\"box\">Grade</label>\n  <input id=\"box\" autocomplete=\"off\">\n  <button>Add</button>\n</form>\n<p id=\"notice\"></p>\n<p id=\"list\"></p>\n<p id=\"average\"></p>","estado":"state"};
export function arranca(document, __p) {
function find                   (selector        , type             )    {
  const thing = document.querySelector(selector);
  if (!(thing instanceof type)) {
    throw new Error("Can't find " + selector);
  }
  return thing;
}

       function readGrade(text        )                     {
  if (text.trim() === "") {
    return undefined;
  }
  const n = Number(text.replace(",", "."));
  return n >= 0 && n <= 10 ? n : undefined;
}


__p(5, () => state);let state        = { grades: [], notice: "" };
__p(7, () => state);const form = find("#form", HTMLFormElement);
__p(8, () => state);const box = find("#box", HTMLInputElement);
__p(9, () => state);const list = find("#list", HTMLElement);
__p(10, () => state);const average = find("#average", HTMLElement);
__p(11, () => state);const notice = find("#notice", HTMLElement);
function draw()       {
  __p(14, () => state);const total = state.grades.reduce((t, n) => t + n, 0);
  __p(15, () => state);list.textContent = state.grades.join(" · ");
  __p(16, () => state);average.textContent = state.grades.length === 0 ? "No grades yet" : "Average: " + (total / state.grades.length).toFixed(1);
  __p(17, () => state);notice.textContent = state.notice;
}
__p(20, () => state);form.addEventListener("submit", (e) => {
  __p(21, () => state);e.preventDefault();
  __p(22, () => state);const n = readGrade(box.value);
  __p(23, () => state);if (n === undefined) {
    __p(24, () => state);state = { ...state, notice: "Type a number from 0 to 10" };
  } else {
    __p(26, () => state);state = { grades: [...state.grades, n], notice: "" };
    __p(27, () => state);box.value = "";
  }
  __p(29, () => state);draw();
});
__p(31, () => state);draw();
}
