const box = document.querySelector("#grade");
if (box === null) {
  throw new Error("The box is not there");
}
if (box instanceof HTMLInputElement) {
  box.value = "7,5";
}
