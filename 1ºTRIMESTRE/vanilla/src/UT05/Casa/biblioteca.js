"use strict";

/**
 * Filtra los juegos disponibles en stock con un precio menor o igual a 40 euros.
 * @param {Array<Object>} listaJuegos - Array con los objetos de los juegos.
 * @returns {Array<Object>} Nuevo array con los juegos que cumplen el filtro.
 */
const obtenerJuegosBaratosEnStock = (listaJuegos) => {
    let juegosBaratos = [];

    if (!Array.isArray(listaJuegos)) {
        console.error(`ERROR: El parámetro introducido no es un array válido, zoquete.`);
    } else {
        juegosBaratos = listaJuegos.filter((juego) => {
            const { enStock, precio } = juego;
            return enStock === true && precio <= 40;
        });
    }

    return juegosBaratos;
};

/**
 * Transforma un listado de juegos en un array de etiquetas de texto formateadas.
 * @param {Array<Object>} listaJuegos - Array con los objetos de los juegos.
 * @returns {Array<string>} Nuevo array con las etiquetas de cada juego.
 */
const generarEtiquetasCatalogo = (listaJuegos) => {
    let etiquetas = [];

    if (!Array.isArray(listaJuegos)) {
        console.error(`ERROR: El parámetro introducido no es un array válido, zoquete.`);
    } else {
        etiquetas = listaJuegos.map((juego) => {
            const { titulo, genero, precio } = juego;
            let textoPrecio = ``;

            if (precio === 0) {
                textoPrecio = `Gratis`;
            } else {
                textoPrecio = `${precio.toFixed(2)}€`;
            }

            return `${titulo} [${genero}] -> ${textoPrecio}`;
        });
    }

    return etiquetas;
};

/**
 * Muestra por consola el listado numerado de juegos y el importe total del catálogo.
 * @param {Array<Object>} listaJuegos - Array con los objetos de los juegos.
 * @returns {void}
 */
const mostrarInformeCatalogo = (listaJuegos) => {
    if (!Array.isArray(listaJuegos) || listaJuegos.length === 0) {
        console.error(`ERROR: La lista introducida no es válida o está vacía, zoquete.`);
    } else {
        let sumaTotal = 0;

        listaJuegos.forEach((juego, indice) => {
            const { titulo, precio } = juego;
            sumaTotal += precio;
            console.log(`${indice + 1}. ${titulo} - ${precio.toFixed(2)}€`);
        });

        console.log(`Importe total del catálogo: ${sumaTotal.toFixed(2)}€`);
    }
};

export {
    obtenerJuegosBaratosEnStock,
    generarEtiquetasCatalogo,
    mostrarInformeCatalogo,
};