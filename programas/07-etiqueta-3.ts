type Efectivo = { tipo: "efectivo"; entregado: number };
type Tarjeta = { tipo: "tarjeta"; numero: string };
type Movil = { tipo: "movil"; telefono: string };
type Bono = { tipo: "bono"; codigo: string };
type Pago = Efectivo | Tarjeta | Movil | Bono;

function recibo(pago: Pago): string {
  switch (pago.tipo) {
    case "efectivo":
      return "Entrega " + pago.entregado + " €";
    case "tarjeta":
      return "Tarjeta acabada en " + pago.numero.slice(-4);
    case "movil":
      return "Enviado al " + pago.telefono;
  }
}
