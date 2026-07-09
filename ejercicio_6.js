let compra = 100000;
let descuento = compra * 0.10;
let valorCnDescuento = compra - descuento;
let iva = valorCnDescuento * 0.19;
let total = valorCnDescuento + iva;

console.log("Valor de la compra: $" + compra);
console.log("Descuento (10%): $" + descuento);
console.log("Valor con descuento: $" + valorCnDescuento);
console.log("IVA (19%): $" + iva);
console.log("Total a pagar: $" + total);