type Cargando = { tipo: "cargando" };
type Listo = { tipo: "listo"; notas: number[] };
type Fallo = { tipo: "fallo"; motivo: string };

function pantalla(estado: Cargando | Listo | Fallo): string {
  switch (estado.tipo) {
    case "cargando":
      return "Un momento…";
    case "listo":
      return estado.notas.length + " notas";
    case "fallo":
      return "No ha podido ser: " + estado.motivo;
  }
}

console.log(pantalla({ tipo: "cargando" }));
console.log(pantalla({ tipo: "listo", notas: [9, 7] }));
