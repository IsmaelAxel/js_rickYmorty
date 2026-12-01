const mensaje = document.querySelector("#mensaje")
const contenedor = document.querySelector("#contenedor-personajes")

//jfuncion para mostrar un mensaje 

export const mostrarMensaje = (texto) => {
    mensaje.textContent = texto
}

//Funcion para mostrar a los personajes 

export const mostrarPersonajes = (personajes) => {
    contenedor.innerHTML = ""

    personajes.forEach(personaje => {
        const tarjeta = document.createElement("article")
        tarjeta.classList.add("tarjeta")
        const imagen = document.createElement("img")
        imagen.src = personaje.image
        imagen.alt = personaje.name

        const informacion = document.createElement("div")
        informacion.classList.add("tarjeta-info")

        const nombre = document.createElement("h3")
        nombre.textContent = personaje.name

        const estado = document.createElement("p")
        estado.textContent = `Estado: ${personaje.status}`

        const especie = document.createElement("p")
        especie.textContent = `Especie: ${personaje.species}`

        informacion.appendChild(nombre)
        informacion.appendChild(estado)
        informacion.appendChild(especie)

        tarjeta.appendChild(imagen)
        tarjeta.appendChild(informacion)

        contenedor.appendChild(tarjeta)
        
    });
}