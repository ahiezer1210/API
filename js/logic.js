const cajita = document.getElementById("Cajita")
const boton = document.getElementById("Boton")

async function Users() {
    
        const peticion = await fetch('https://randomuser.me/api/')
        const respuesta = await peticion.json()
        
        const img = document.createElement("img")
        img.src = respuesta.results[0].picture.large
        img.height = 100

        const nombre = document.createElement("h2")
        nombre.textContent = respuesta.results[0].name.first + " " + respuesta.results[0].name.last

        const email = document.createElement("p")
        email.textContent = respuesta.results[0].email

        const pais = document.createElement("p")
        pais.textContent = respuesta.results[0].location.country


        const Fotovieja = document.querySelector("img")
        if (Fotovieja) {
            Fotovieja.remove()
        }
        const Nombrevieja = document.querySelector("h2")
        if (Nombrevieja) {
            Nombrevieja.remove()
        }
        const Emailviejo = document.querySelector("p")
        if (Emailviejo) {
            Emailviejo.remove()
        }
        const Paisviejo = document.querySelector("p")
        if (Paisviejo) {
            Paisviejo.remove()
        }
        cajita.appendChild(img)

        cajita.appendChild(nombre)

        cajita.appendChild(email)
        
        cajita.appendChild(pais)
    }



Users()

boton.addEventListener("click", Users)