let sueldoBase = 1500000;
let venta1= 200000;
let venta2= 300000;
let venta3= 250000;
let totalVentas = venta1 + venta2 + venta3;
let comision = totalVentas * 0.10;
let totalMes = sueldoBase + comision;

console.log("Sueldo base: $" + sueldoBase);
console.log("Total ventas: $" + totalVentas);
console.log("Comisión : $" + comision);
console.log("Total a recibir: $" + totalMes);