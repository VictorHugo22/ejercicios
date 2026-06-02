const listaPersonaje = document.getElementById('lista');
const btnCargar = document.getElementById("btnCargar");


async function datos() {
    try {
        let respuesta = await fetch('https://rickandmortyapi.com/api/character');
        let info = await respuesta.json();

        
        
        const personaje = info.results;
        console.log("...........", personaje);
        listaPersonaje.innerHTML = "";

        personaje.map((personaje) => {
            const ul = document.createElement("ul");
            ul.innerText = "\n\n" + personaje.id + " - " + personaje.name + " \nEspecie: " + personaje.species + "\n\n";
            listaPersonaje.appendChild(ul);

            const img = document.createElement('img');

            img.src = personaje.image;
            img.style.width = '100px';
            listaPersonaje.appendChild(img);
        });

    } catch (error) {
        console.log("Error al cargar los nombres: ", error);
    } 
}

btnCargar.addEventListener("click", datos);