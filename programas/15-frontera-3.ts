type Pedido = { producto: string; unidades: number };

function lee(dato: unknown): Pedido | string {
  if (typeof dato !== "object" || dato === null) {
    return "No es un objeto";
  }
  if (!("producto" in dato) || typeof dato.producto !== "string") {
    return "Falta el producto";
  }
  if (!("unidades" in dato) || typeof dato.unidades !== "number") {
    return "Las unidades no son un número";
  }
  return { producto: dato.producto, unidades: dato.unidades };
}

console.log(lee(7));
console.log(lee({ unidades: 2 }));
console.log(lee({ producto: "pan", unidades: "2" }));
console.log(lee({ producto: "pan", unidades: 2, clave: "1234" }));
