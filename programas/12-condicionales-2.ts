type Entra = { tipo: "entra"; quien: string };
type Escribe = { tipo: "escribe"; quien: string; texto: string };
type Foto = { tipo: "foto"; quien: string; texto: string; ancho: number };
type Sale = { tipo: "sale"; quien: string };
type Mensaje = Entra | Escribe | Foto | Sale;

type Solo<T, U> = T extends U ? T : never;
type ConTexto = Solo<Mensaje, { texto: string }>;

function buscaGritos(m: ConTexto): boolean {
  return m.texto === m.texto.toUpperCase();
}

console.log(buscaGritos({ tipo: "escribe", quien: "Leo", texto: "GOL" }));
