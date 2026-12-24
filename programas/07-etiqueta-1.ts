type Efectivo = { tipo: "efectivo"; entregado: number };
type Tarjeta = { tipo: "tarjeta"; numero: string };
type Movil = { tipo: "movil"; telefono: string };
type Pago = Efectivo | Tarjeta | Movil;

function recibo(pago: Pago): string {
  return "Tarjeta acabada en " + pago.numero.slice(-4);
}
