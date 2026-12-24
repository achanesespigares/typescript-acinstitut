type Alumno = { nombre: string; tutor?: string };

const clase: Alumno[] = [{ nombre: "Ana", tutor: "Marta" }, { nombre: "Leo" }];
const ana = clase.find((a) => a.nombre === "Ana");
const eva = clase.find((a) => a.nombre === "Eva");
const una = ana?.tutor;
const otra = eva?.tutor ?? "sin tutor";
console.log(una, otra);
