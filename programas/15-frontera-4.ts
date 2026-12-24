type Pedido = { producto: string; unidades: number };

function esPedido(x: unknown): x is Pedido {
  return x !== null;
}

const dato: unknown = 7;
if (esPedido(dato)) {
  console.log(dato.producto.toUpperCase());
}
