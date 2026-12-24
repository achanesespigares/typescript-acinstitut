type Talla = "S" | "M" | "L";

function precio(talla: Talla): number {
  return talla === "L" ? 12 : 10;
}

const pedido = { talla: "M" };
console.log(precio(pedido.talla));
