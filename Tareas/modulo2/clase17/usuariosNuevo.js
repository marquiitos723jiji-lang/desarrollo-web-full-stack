/*
Van a tener que consumir la lista de usuarios:
https://jsonplaceholder.typicode.com/users

y por cada uno de los usuarios, crear 1 tarjeta, mostrando cada una de las propiedades del usuario
*/


let div = document.createElement('div')

div.style.display = 'flex'
div.style.flexDirection = 'column'
div.style.gap = '15px'

document.body.appendChild(div)

fetch("https://jsonplaceholder.typicode.com/users")
   .then((res) => res.json())
   .then((data) => {
        data.forEach((elemento) => {
            let usuarios = document.createElement('article')

            usuarios.style.border = '1px solid black'
            usuarios.style.borderRadius = '5px'
            usuarios.style.display = 'flex'
            usuarios.style.flexDirection = 'column'
            usuarios.style.padding = '10px'

            let id = document.createElement('h2')
            id.textContent = 'ID: ' + elemento.id
            let nombre = document.createElement('h3')
            nombre.textContent = 'Nombre: ' + elemento.name
            let nombreDeUsuario = document.createElement('h3')
            nombreDeUsuario.textContent = 'Nombre de usuario: ' +elemento.username
            let email = document.createElement('h3')
            email.textContent = 'email: ' + elemento.email
            let direccion = document.createElement('h3')
            direccion.textContent = 'Direccion: ' +
                                    'Pais: ' + elemento.address.street + " " +
                                    'Suite: ' + elemento.address.suite + " " +
                                    'Ciudad: ' + elemento.address.city + " " +
                                    'Codigo Postal: ' + elemento.address.zipcode + " " +
                                    'Geografia: ' + 
                                    'Latitud: ' + elemento.address.geo.lat + " " +
                                    'Longitud: ' + elemento.address.geo.lng     
            let celular = document.createElement('h3')
            celular.textContent = 'Celular: ' + elemento.phone
            let sitioWeb = document.createElement('h3')
            sitioWeb.textContent = 'Sitio Web: ' + elemento.website
            let compania = document.createElement('h3')
            compania.textContent = 'Compania: ' +
                                   'Nombre: ' + elemento.company.name + " " +
                                   'Frase Especial: ' + elemento.company.catchPhrase + " " +
                                   'BS: ' + elemento.company.bs
            usuarios.appendChild(id)
            usuarios.appendChild(nombre)
            usuarios.appendChild(nombreDeUsuario)
            usuarios.appendChild(email)
            usuarios.appendChild(direccion)
            usuarios.appendChild(celular)
            usuarios.appendChild(sitioWeb)
            usuarios.appendChild(compania)
            div.appendChild(usuarios)
        })
    })



/*
const { createElement, createContext } = require("react")

let div = document.querySelector("div")

div.style.display = "flex"
div.style.flexDirection = "column"
div.style.gap = "15px"

document.body.appendChild(div)

fetch("https://jsonplaceholder.typicode.com/users")
   .then((res) => res.json())
   .then((data) => {
    data.forEach((elemento) => {
        let usuarios = document.createElement("article")

        usuarios.style.border = "1px solid black"
        usuarios.style.borderRadius = "5px"
        usuarios.style.display = "flex"
        usuarios.style.flexDirection = "column"
        usuarios.style.padding = "10px"

        let id = document.createElement('h2')
        id.textContent = elemento.id
        let nombre = document.createElement('h3')
        nombre.textContent = elemento.name
        let nombreDeUsuario = document.createElement('h3')
        nombreDeUsuario.textContent = elemento.username
        let email = document.createElement('h3')
        email.textContent = elemento.email
        let direccion = document.createElement('h3')
        direccion.textContent = elemento.address

        usuarios.appendChild(id)
        usuarios.appendChild(nombre)
        usuarios.appendChild(nombreDeUsuario)
        usuarios.appendChild(email)
        usuarios.appendChild(direccion)

        div.appendChild(usuarios)

        let pais = document.createElement('h3')
        pais.textContent = elemento.street
        let suite = document.createElement('h3')
        suite.textContent = elemento.suite
        let ciudad = document.createElement('h3')
        ciudad.textContent = elemento.city
        let codigoPostal = document.createElement('h3')
        codigoPostal.textContent = elemento.zipcode
        let geografia = document.createElement('h3')
        geografia.textContent = elemento.geo
        
        direccion.appendChild(pais)
        direccion.appendChild(suite)
        direccion.appendChild(ciudad)
        direccion.appendChild(codigoPostal)
        direccion.appendChild(geografia)

        let latitud = document.createElement('h3')
        latitud.textContent = elemento.lat
        let longitud = document.createElement('h3')
        longitud.textContent = elemento.longitud

        geografia.appendChild(latitud)
        geografia.appendChild(longitud)

        let celular = document.createElement('h3')
        celular.textContent = elemento.phone
        let sitioWeb = document.createElement('h3')
        sitioWeb.textContent = elemento.website
        let compania = document.createElement('h3')
        compania.textContent = elemento.company

        usuarios.appendChild(celular)
        usuarios.appendChild(sitioWeb)
        usuarios.appendChild(compania)

        let nombreDeCompania = document.createElement('h3')
        nombreDeCompania.textContent = elemento.name
        let muletilla = document.createElement('h3')
        muletilla.textContent = elemento.catchPhrase
        let jergaEmpresarial = document.createElement('h3')
        jergaEmpresarial.textContent = elemento.bs

        compania.appendChild(nombreDeCompania)
        compania.appendChild(muletilla)
        compania.appendChild(jergaEmpresarial)
    })
   })
*/