function espera(ms: number): Promise<void> {
  return new Promise((listo) => {
    setTimeout(() => listo(), ms);
  });
}

async function guarda(): Promise<void> {
  await espera(300);
  console.log("Guardado de verdad");
}

async function boton(): Promise<void> {
  guarda();
  console.log("¡Todo guardado!");
}

boton();
