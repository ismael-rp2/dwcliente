"use strict";

/**
 * Filtra las películas que están en cartelera y duran 120 minutos o más.
 * @param {Array<Object>} listaPeliculas - Array con los objetos de películas.
 * @returns {Array<Object>} Nuevo array con las películas filtradas.
 */
const obtenerPeliculasLargasEnCartelera = (listaPeliculas) => {
    let peliculasFiltradas = [];

    if (!Array.isArray(listaPeliculas) || listaPeliculas.length === 0) {
        console.error(`ERROR: El array introducido no es válido o está vacío. Inténtalo otra vez.`);
    } else {
        peliculasFiltradas = listaPeliculas.filter((pelicula) => {
            return pelicula.enCartelera === true && pelicula.duracion >= 120;
        });
    }

    return peliculasFiltradas;
};

export { obtenerPeliculasLargasEnCartelera };