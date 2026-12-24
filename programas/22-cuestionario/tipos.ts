export type Pregunta =
  | { tipo: "opciones"; texto: string; opciones: string[]; buena: number }
  | { tipo: "numero"; texto: string; buena: number };

export type Estado =
  | { fase: "preguntando"; numero: number; aciertos: number }
  | { fase: "corregida"; numero: number; aciertos: number; acierto: boolean }
  | { fase: "final"; aciertos: number };

export type Accion =
  | { tipo: "responde"; respuesta: string }
  | { tipo: "sigue" }
  | { tipo: "otraVez" };
