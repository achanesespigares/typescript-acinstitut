const casilla = document.querySelector("#nota");
if (casilla === null) {
  throw new Error("No está la casilla");
}
if (casilla instanceof HTMLInputElement) {
  casilla.value = "7,5";
}
