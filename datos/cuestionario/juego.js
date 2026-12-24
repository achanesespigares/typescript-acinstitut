export const EMPIEZA = { fase: "preguntando", numero: 0, aciertos: 0 };
export function esBuena(pregunta, respuesta) {
    switch (pregunta.tipo) {
        case "opciones":
            return pregunta.opciones[pregunta.buena] === respuesta;
        case "numero":
            return respuesta.trim() !== "" && Number(respuesta.replace(",", ".")) === pregunta.buena;
    }
}
export function siguiente(preguntas, estado, accion) {
    switch (accion.tipo) {
        case "responde": {
            if (estado.fase !== "preguntando")
                return estado;
            const pregunta = preguntas[estado.numero];
            if (pregunta === undefined)
                return estado;
            const acierto = esBuena(pregunta, accion.respuesta);
            const aciertos = estado.aciertos + (acierto ? 1 : 0);
            return { fase: "corregida", numero: estado.numero, aciertos, acierto };
        }
        case "sigue": {
            if (estado.fase !== "corregida")
                return estado;
            const numero = estado.numero + 1;
            const quedan = numero < preguntas.length;
            return quedan
                ? { fase: "preguntando", numero, aciertos: estado.aciertos }
                : { fase: "final", aciertos: estado.aciertos };
        }
        case "otraVez":
            return EMPIEZA;
    }
}
