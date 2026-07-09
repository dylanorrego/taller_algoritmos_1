let salario = 2000000;
let ahorro = 100000;

let salud = salario * 0.125;
let pension = salario * 0.16;

let totalRecibir = salario - salud - pension - ahorro;

console.log("_____COLILLA DE PAGO_____");
console.log("Salario del empleado: $" + salario);
console.log("Ahorro mensual: $" + ahorro);
console.log("Descuento salud (12.5%): $" + salud);
console.log("Descuento pensión (16%): $" + pension);
console.log("Total a recibir: $" + totalRecibir);