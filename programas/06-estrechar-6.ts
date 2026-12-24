const caja: { dulce: string | null } = { dulce: "turrón" };

function meriendo(): void {
  caja.dulce = null;
}

if (caja.dulce !== null) {
  meriendo();
  console.log(caja.dulce.toUpperCase());
}
