type Pedido = { producto: string; unidades: number };

function esPedido(x: unknown): x is Pedido {
  return typeof x === "object" && x !== null
    && "producto" in x && typeof x.producto === "string"
    && "unidades" in x && typeof x.unidades === "number";
}

function atiende(texto: string): string {
  const dato: unknown = JSON.parse(texto);
  if (esPedido(dato)) {
    return "Hay que hacer " + (dato.unidades + 1);
  }
  return "Esto no es un pedido";
}

console.log(atiende('{ "producto": "pan", "unidades": 2 }'));
console.log(atiende('{ "producto": "pan", "unidades": "2" }'));
