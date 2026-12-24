setTimeout(() => {
  console.log("Tarea");
}, 0);
queueMicrotask(() => {
  console.log("Microtarea");
});
Promise.resolve().then(() => {
  console.log("Promesa");
});
console.log("El programa");
