function count(ms: number): void {
  const end = Date.now() + ms;
  while (Date.now() < end) {}
}

setTimeout(() => {
  console.log("The button was clicked!");
}, 100);
count(500);
console.log("I've finished counting");
