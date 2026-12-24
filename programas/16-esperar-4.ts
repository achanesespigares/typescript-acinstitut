function pide(quien: string, tarda: number): Promise<number> {
  return new Promise((listo, mal) => {
    setTimeout(() => (quien === "Leo" ? mal(new Error("Leo no contesta")) : listo(9)), tarda);
  });
}

async function notas(): Promise<void> {
  try {
    const todas = await Promise.all([pide("Ana", 300), pide("Leo", 100), pide("Eva", 200)]);
    console.log(todas);
  } catch (e) {
    console.log(e instanceof Error ? e.message : "Algo raro");
  }
}

notas();
