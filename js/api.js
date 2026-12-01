const API = "https://rickandmortyapi.com/api/character"

//Funcion para obtener personajes 

export const obtenerPersonajes = async () => {
    try {
        const respuesta = await fetch(API)

        if (!respuesta.ok) {
            throw new error("No se pudieron obtener los personajes")
        }

        const datos = await respuesta.json()

        console.log("resultados: ", datos.results);

        return datos.results

    } catch (error) {
        console.log("Error en la API:", error);
        throw error
    }
}
