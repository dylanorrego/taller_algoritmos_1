let prestamo = 10000000;
let tasa = 0.05;

let interesAnual = prestamo * tasa;
let interesTrimestre = interesAnual / 4;
let interesMensual = interesAnual / 12;
let interesTotal5Anios = interesAnual * 5;
let totalPagar = prestamo + interesTotal5Anios;

console.log("Monto del prestamo: $" + prestamo);
console.log("Interes en un año: $" + interesAnual);
console.log("Interes del tercer trimestre: $" + interesTrimestre);
console.log("Interes del primer mes: $" + interesMensual);
console.log("Interes total en 5 años: $" + interesTotal5Anios);
console.log("Total a pagar: $" + totalPagar);