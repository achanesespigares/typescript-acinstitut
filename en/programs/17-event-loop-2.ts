setTimeout(() => {
  console.log("Task");
}, 0);
queueMicrotask(() => {
  console.log("Microtask");
});
Promise.resolve().then(() => {
  console.log("Promise");
});
console.log("The program");
