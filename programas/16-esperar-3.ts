const NOTAS = { Ana: 9, Leo: 7, Eva: 8 };

function pide(quien: keyof typeof NOTAS, tarda: number): Promise<number> {
  return new Promise((listo) => {
    setTimeout(() => listo(NOTAS[quien]), tarda);
  });
}

async function media(): Promise<void> {
  const [ana, leo, eva] = await Promise.all([
    pide("Ana", 300),
    pide("Leo", 500),
    pide("Eva", 200),
  ]);
  console.log("Media:", (ana + leo + eva) / 3);
}

media();
