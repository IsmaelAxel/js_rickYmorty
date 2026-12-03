const mensaje = document.querySelector("#mensaje")
const contenedor = document.querySelector("#contenedor-personajes")
const contenedorFavoritos = document.querySelector("#contenedor-favoritos")

//jfuncion para mostrar un mensaje 

export const mostrarMensaje = (texto) => {
    mensaje.textContent = texto
}

//Funcion para mostrar a los personajes 


// Funcion para mostrar a los personajes

export const mostrarPersonajes = (
    personajes, favoritos, gestionarFavorito
) => {
    contenedor.innerHTML = "";

    personajes.forEach(personaje => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        const imagen = document.createElement("img");
        imagen.src = personaje.image;
        imagen.alt = personaje.name;

        const informacion = document.createElement("div");
        informacion.classList.add("tarjeta-info");

        const nombre = document.createElement("h3");
        nombre.textContent = personaje.name;

        const estado = document.createElement("p");
        estado.textContent = `Estado: ${personaje.status}`;

        const especie = document.createElement("p");
        especie.textContent = `Especie: ${personaje.species}`;

        // Botón de favoritos
        const botonFavorito = document.createElement("button");
        botonFavorito.classList.add("btn-favorito");

        // Comprobar si ya es favorito
        const esFavorito = favoritos.some((favorito) => {
            return favorito.id === personaje.id;
        });

        botonFavorito.textContent = esFavorito ? "★" : "☆";

        // Evento del botón
        botonFavorito.addEventListener("click", () => {
            gestionarFavorito(personaje);
        });

        // Agregar elementos a la tarjeta
        informacion.appendChild(nombre);
        informacion.appendChild(estado);
        informacion.appendChild(especie);
        informacion.appendChild(botonFavorito);

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(informacion);

        contenedor.appendChild(tarjeta);
    });
};

// Mostrar personajes favoritos
export const mostrarFavoritos = (favoritos, gestionarFavorito) => {

    contenedorFavoritos.innerHTML = "";

    if (favoritos.length === 0) {
        contenedorFavoritos.textContent =
            "Todavía no tenés personajes favoritos.";

        return;
    }

    favoritos.forEach((personaje) => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        const imagen = document.createElement("img");
        imagen.src = personaje.image;
        imagen.alt = personaje.name;

        const informacion = document.createElement("div");
        informacion.classList.add("tarjeta-info");

        const nombre = document.createElement("h3");
        nombre.textContent = personaje.name;

        const estado = document.createElement("p");
        estado.textContent = `Estado: ${personaje.status}`;

        const especie = document.createElement("p");
        especie.textContent = `Especie: ${personaje.species}`;

        const boton = document.createElement("button");
        boton.textContent = "Quitar de favoritos";

        boton.addEventListener("click", () => {
            gestionarFavorito(personaje);
        });

        informacion.appendChild(nombre);
        informacion.appendChild(estado);
        informacion.appendChild(especie);
        informacion.appendChild(boton);

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(informacion);

        contenedorFavoritos.appendChild(tarjeta);
    });
};