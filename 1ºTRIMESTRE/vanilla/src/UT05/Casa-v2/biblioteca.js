"use strict";

/**
 * Vacía por completo todos los nodos hijos de un contenedor del DOM.
 * @param {HTMLElement} contenedor - Nodo del DOM que se desea vaciar.
 */
const vaciarContenedor = (contenedor) => {
    while (contenedor.firstChild) {
        contenedor.removeChild(contenedor.firstChild);
    }
};

/**
 * Inserta en el contenedor un mensaje de alerta cuando no hay películas.
 * @param {HTMLElement} contenedor - Nodo donde se inserta el aviso.
 */
const mensajeError = (contenedor) => {
    contenedor.insertAdjacentHTML(
        `beforeend`,
        `<p class="alerta-error">No hay películas disponibles para mostrar.</p>`
    );
};

/**
 * Valida los datos de entrada y gestiona el pintado de la cartelera en el DOM.
 * @param {Array<Object>} peliculas - Array con los objetos de películas.
 * @param {string} idContenedor - ID del contenedor HTML donde se mostrarán las tarjetas.
 */
const mostrarPeliculas = (peliculas, idContenedor) => {
    const contenedor = document.getElementById(idContenedor);

    if (!contenedor || !Array.isArray(peliculas)) {
        console.error(`ERROR: Los datos introducidos no son válidos, zoquete.`);
    } else if (peliculas.length === 0) {
        vaciarContenedor(contenedor);
        mensajeError(contenedor);
    } else {
        listarPeliculas(peliculas, contenedor);
        console.log(`Listado completado correctamente.`);
    }
};

/**
 * Genera y renderiza las tarjetas HTML de cada película dentro del contenedor.
 * @param {Array<Object>} peliculas - Array con los objetos de películas a pintar.
 * @param {HTMLElement} contenedor - Nodo del DOM donde se inyectan las tarjetas.
 */
const listarPeliculas = (peliculas, contenedor) => {
    vaciarContenedor(contenedor);
    let elemento = ``;

    peliculas.forEach((pelicula) => {
        let precioFormateado = ``;
        if (pelicula.precio === 0) {
            precioFormateado = `Entrada Gratuita`;
        } else {
            precioFormateado = `${pelicula.precio.toFixed(2)}€`;
        }

        elemento += `<article id="pelicula-${pelicula.id}" class="tarjeta-pelicula">`;
        elemento += `<h2 class="titulo">${pelicula.titulo}</h2>`;
        elemento += `<p>Director: ${pelicula.director}</p>`;
        elemento += `<p>Entradas disponibles: ${pelicula.entradasDisponibles}</p>`;
        elemento += `<p class="precio">${precioFormateado}</p>`;
        elemento += `<ul>`;

        pelicula.reparto.forEach((actor) => {
            elemento += `<li>${actor}</li>`;
        });

        elemento += `</ul></article>`;
    });

    contenedor.insertAdjacentHTML(`beforeend`, elemento);
    claseDestacado(peliculas);
};

/**
 * Añade la clase CSS destacado a las tarjetas cuya propiedad destacado sea verdadera.
 * @param {Array<Object>} peliculas - Array con los objetos de películas.
 */
const claseDestacado = (peliculas) => {
    peliculas.forEach((pelicula) => {
        const articulo = document.getElementById(`pelicula-${pelicula.id}`);

        if (articulo && pelicula.destacado === true) {
            articulo.classList.add(`destacado`);
            console.log(`Se ha añadido la clase 'destacado' a: ${articulo.id}`);
        }
    });
};

/**
 * Filtra y devuelve un nuevo array con las películas de un director concreto.
 * @param {Array<Object>} peliculas - Array con los objetos de películas.
 * @param {string} director - Nombre del director por el que filtrar.
 * @returns {Array<Object>} Nuevo array con las películas que coinciden con el director.
 */
const filtrarPorDirector = (peliculas, director) => {
    let peliculasFiltradas = [];

    if (!Array.isArray(peliculas)) {
        console.error(`ERROR: El parámetro peliculas no es un array válido, zoquete.`);
    } else {
        peliculasFiltradas = peliculas.filter((pelicula) => {
            return pelicula.director === director;
        });
    }
    return peliculasFiltradas;
};


const filtrarPorPrecioMaximo = (peliculas, precioMax) => {
    let peliculasFiltradas = [];

    if(!Array.isArray(peliculas)){
        console.error(`ERROR: El parámetro peliculas no es un array válido, zoquete.`);
    } else {
        peliculasFiltradas = peliculas.filter((pelicula) => {
            return pelicula.precio <= precioMax;
        });
    }
    return peliculasFiltradas;
};


export {
    vaciarContenedor,
    mostrarPeliculas,
    filtrarPorDirector,
    filtrarPorPrecioMaximo
};