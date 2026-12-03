export const obtenerFavoritos = () => {
    const datos = localStorage.getItem("favoritos")
    return datos ? JSON.parse(datos) : []
}

//Guardar favoritos el localstorage

export const guardarFavoritos = (favoritos) => {
    localStorage.setItem("favoritos", JSON.stringify(favoritos))
}

//Agregar o quitar un personaje 
export const alternarFavoritos = (favoritos, personaje) => {

    const existe = favoritos.some((favorito) => {
        return favorito.id === personaje.id
    })

    if(existe){
        return favoritos.filter((favorito) => {
            return favorito.id !== personaje.id
        })
    }

    return [...favoritos, personaje]
}