const NOTAS = { Ana: 9, Leo: 7, Eva: 8 };

function pide(quien: keyof typeof NOTAS, tarda: number): Promise<number> {
  return new Promise((listo) => {
    setTimeout(() => listo(NOTAS[quien]), tarda);
  });
}

const nota = pide("Ana", 300);
console.log(nota + 1);
