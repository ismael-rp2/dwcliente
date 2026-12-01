"use strict";

import { peliculas } from "./datos.js";
import {
    mostrarPeliculas,
    filtrarPorDirector,
    filtrarPorPrecioMaximo,
} from "./biblioteca.js";

// 1. Pintado inicial
mostrarPeliculas(peliculas, `fichaPelicula`);

// 2. Comprobación del filtro tras 3 segundos (se actualizará en pantalla)
setTimeout(() => {
    const peliculasNolan = filtrarPorDirector(peliculas, `Christopher Nolan`);
    mostrarPeliculas(peliculasNolan, `fichaPelicula`);
}, 3000);