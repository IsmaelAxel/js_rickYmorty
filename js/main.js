//Importo funciones de api.js y ui.js

import { obtenerPersonajes } from "./api.js";
import { mostrarMensaje, mostrarPersonajes, mostrarFavoritos } from "./ui.js";
import {
    obtenerFavoritos, guardarFavoritos, alternarFavoritos
} from "./favoritos.js";


const buscador = document.querySelector("#buscador")

//Array donde se almacena los personajes

let personajes = []

let favoritos = obtenerFavoritos();
//Cargar todos los personajes

const cargarPersonajes = async () => {
    try {
       const gestionarFavorito = (personaje) => {

            favoritos = alternarFavoritos(favoritos, personaje);

            guardarFavoritos(favoritos);

            // Mantener el buscador funcionando
            const texto = buscador.value.toLowerCase();

            const personajesFiltrados = personajes.filter((personaje) => {
                return personaje.name.toLowerCase().includes(texto);
            });

            mostrarPersonajes(
                personajesFiltrados,
                favoritos,
                gestionarFavorito
            );

            mostrarFavoritos(favoritos, gestionarFavorito);
        };

        mostrarMensaje("Cargando personjes....")

        personajes = await obtenerPersonajes()

        mostrarPersonajes(
            personajes,
            favoritos,
            gestionarFavorito
        );

        // Gestionar favoritos
 

        mostrarFavoritos(favoritos, gestionarFavorito);

        mostrarMensaje(`Se cargaron ${personajes.length} personajes`)

    } catch (error) {
        mostrarMensaje("No se pudieron traer los personajes")
    }
}


//Filtrar personajes
buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase()

    const personajesFiltrados = personajes.filter((personaje) => {
        return personaje.name.toLowerCase().includes(texto);
    })
    mostrarPersonajes(personajesFiltrados)
})

cargarPersonajes()