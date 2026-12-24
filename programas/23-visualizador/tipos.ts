export type Paso = { linea: number; datos: Record<string, string> };
export type Grabacion = { codigo: string[]; pasos: Paso[] };
