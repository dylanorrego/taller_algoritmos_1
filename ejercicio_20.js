let precioUnitario = 50000;
let cantidad = 6;
let descuento = 10000;

let subtotal = (precioUnitario * cantidad) - descuento;
let iva = subtotal * 0.19;
let precioNeto = subtotal + iva;

console.log("subtotal: $" + subtotal);
console.log("IVA: $" + iva);
console.log("Precio neto: $" + precioNeto);