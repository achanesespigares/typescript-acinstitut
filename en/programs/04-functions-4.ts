function repeat(times: number, action: (n: number) => void): void {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

repeat(3, (n) => {
  console.log("Pass", n);
});
