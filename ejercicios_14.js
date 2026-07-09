let precio1 = 20000;
let precio2 = 15000;
let precio3 = 10000;
let precio4 = 25000;

let cantidad1 = 2;
let cantidad2 = 3;
let cantidad3 = 1;
let cantidad4 = 4;

let sub1 = precio1 * cantidad1;
let sub2 = precio2 * cantidad2;
let sub3 = precio3 * cantidad3;
let sub4 = precio4 * cantidad4;

let subtotal = sub1 + sub2 + sub3 + sub4;
let iva = subtotal * 0.19;
let total = subtotal + iva;

console.log("_____ FACTURA _____");
console.log("Articulo 1: $" + sub1);
console.log("Articulo 2: $" + sub2);
console.log("Articulo 3: $" + sub3);
console.log("Articulo 4: $" + sub4);
console.log("Subtotal: $" + subtotal);
console.log("IVA (19%): $" + iva);
console.log("Total: $" + total);