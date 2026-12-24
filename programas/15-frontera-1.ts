type Pedido = { producto: string; unidades: number };

const texto = '{ "producto": "pan", "unidades": "2" }';
const pedido = JSON.parse(texto) as Pedido;
const total = pedido.unidades + 1;
console.log("Hay que hacer", total);
