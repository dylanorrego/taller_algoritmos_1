let parcial1 = 4.5;
let parcial2 = 5.0;
let parcial3 = 2.5;
let examenFinal = 4.2;
let trabajoFinal = 4.8;

let promedioParciales = (parcial1 + parcial2 + parcial3) / 3;
let calificacionFinal = (promedioParciales * 0.55) + 
                        (examenFinal * 0.30);
                        (trabajoFinal * 0.15);

console.log("Calificación final: " + calificacionFinal);
