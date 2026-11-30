"use strict";

import { juegos } from "./datos.js";
import { 
    obtenerJuegosBaratosEnStock,
    generarEtiquetasCatalogo,
    mostarInformacionCatalogo
} from "./biblioteca.js";

console.log(`Ejercicio 1:`);
const ejercicio1 = obtenerJuegosBaratosEnStock(juegos);
console.log(ejercicio1);


console.log(`\nEjercicio 2:`);
const ejercicio2 = generarEtiquetasCatalogo(juegos);
console.log(ejercicio2);

console.log(`\nEjercicio 3:`);
const ejercicio3 = mostarInformacionCatalogo(juegos);
console.log(ejercicio3);