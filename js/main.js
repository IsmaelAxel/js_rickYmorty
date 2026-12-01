//Importo funciones de api.js y ui.js

import { obtenerPersonajes } from "./api.js";
import { mostrarMensaje, mostrarPersonajes } from "./ui.js";

const buscador = document.querySelector("#buscador")

//Array donde se almacena los personajes

let personajes = []

//Cargar todos los personajes

const cargarPersonajes = async () => {
    try {
        mostrarMensaje("Cargando personjes....")

        personajes = await obtenerPersonajes()

        mostrarPersonajes(personajes)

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