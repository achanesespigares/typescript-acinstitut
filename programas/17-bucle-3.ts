const nada = Promise.resolve();

async function prepara(): Promise<void> {
  console.log("Pongo el agua");
  await nada;
  console.log("Echo la pasta");
}

prepara();
console.log("Pongo la mesa");
