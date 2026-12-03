"use strict";


const seleccionarImagen = () => {
    const imagen = document.getElementById(`banco-piezas`);
    let contador = 1;

    while(contador < 10){
        imagen.insertAdjacentHTML(`beforeend`, `<img src="./img/${contador}.png"></img>`);
        console.log(`Se ha añadido la pieza: ${contador}-pieza`);
        contador++;
    };

};

const arrayImagenes = () => {
    const imagen = document.getElementsByTagName(`img`);
    console.log(imagen);
    const arrayVacio = [];
    arrayVacio = [...arrayVacio, imagen[2]];
    console.log(arrayVacio);

};

export {
    seleccionarImagen,
    arrayImagenes
};