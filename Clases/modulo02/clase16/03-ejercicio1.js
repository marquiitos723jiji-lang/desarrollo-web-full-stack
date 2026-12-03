// Extraer propiedades
// Renombrar
// Usar valores por defecto

let cliente = {
    id: 1011,
    nombre: "Carlos",
    apellido: "Gimenez",
    edad: 41,
}

let { localidad: ubicacion = "Desconocida" } = cliente

console.log(ubicacion)