"use strict";

import { peliculas } from "./datos.js";

import { obtenerPeliculasLargasEnCartelera } from "./biblioteca.js";

console.log(`Ejercicio 1`);
const ejercicio1 = obtenerPeliculasLargasEnCartelera(peliculas);
console.log(ejercicio1);