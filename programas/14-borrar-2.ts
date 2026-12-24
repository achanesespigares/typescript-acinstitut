const texto = '{ "nombre": "Ana", "nota": "9" }';
const ana = JSON.parse(texto) as { nombre: string; nota?: number };
const nota: number = ana.nota!;
console.log(nota + 1);
