function cuenta(ms: number): void {
  const fin = Date.now() + ms;
  while (Date.now() < fin) {}
}

setTimeout(() => {
  console.log("¡Han pulsado el botón!");
}, 100);
cuenta(500);
console.log("He terminado de contar");
