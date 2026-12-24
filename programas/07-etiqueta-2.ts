type Efectivo = { tipo: "efectivo"; entregado: number };
type Tarjeta = { tipo: "tarjeta"; numero: string };
type Movil = { tipo: "movil"; telefono: string };
type Pago = Efectivo | Tarjeta | Movil;

function recibo(pago: Pago): string {
  if (pago.tipo === "efectivo") {
    return "Entrega " + pago.entregado + " €";
  }
  if (pago.tipo === "tarjeta") {
    return "Tarjeta acabada en " + pago.numero.slice(-4);
  }
  return "Enviado al " + pago.telefono;
}

console.log(recibo({ tipo: "tarjeta", numero: "4000123412345678" }));
console.log(recibo({ tipo: "movil", telefono: "600 000 000" }));
