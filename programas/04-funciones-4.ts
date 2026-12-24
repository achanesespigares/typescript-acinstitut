function repite(veces: number, haz: (n: number) => void): void {
  for (let i = 1; i <= veces; i++) {
    haz(i);
  }
}

repite(3, (n) => {
  console.log("Vuelta", n);
});
