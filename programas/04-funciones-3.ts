const notas = [9, 4, 7];
const subidas = notas.map((n) => {
  return n + 1;
});
const aprobadas = notas.filter((n) => n >= 5);
console.log(subidas, aprobadas);
