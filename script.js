const contenedorPersonajes = document.getElementById('contenedorPersonajes');
const contenedorPersonajesEliminados = document.getElementById('contenedorPersonajesEliminados');
const contenedorObjetos = document.getElementById('contenedorObjetos');
const contenedorAssign = document.getElementById('contenedorAssign');
const btnPush = document.getElementById('btnPush');
const resultadoPush = document.getElementById('resultadoPush');
const btnPop = document.getElementById('btnPop');
const resultadoPop = document.getElementById('resultadoPop');
const btnShift = document.getElementById('btnShift');
const resultadoShift = document.getElementById('resultadoShift');
const btnUnshift = document.getElementById('btnUnshift');
const resultadoUnshift = document.getElementById('resultadoUnshift');
const btnSplice = document.getElementById('btnSplice');
const resultadoSplice = document.getElementById('resultadoSplice');
const btnKeys = document.getElementById('btnKeys');
const btnValues = document.getElementById('btnValues');
const btnEntries = document.getElementById('btnEntries');
const btnAssign = document.getElementById('btnAssign');


let personajes = [];
let personajeEliminado = [];
let info;
let duplicado = [];

async function consultarPersonajes() {
    try {
        const respuesta = await fetch('https://rickandmortyapi.com/api/character');
        info = await respuesta.json();

        personajes = info.results;

        mostrarPersonajes(personajes);

    } catch (error) {
        console.log("Error al cargar los nombres: ", error);
    }
}

function mostrarPersonajes() {
    let html = "";

    personajes.forEach(personaje => {
        html += `
                <div class="tarjetaPersonaje">
                    <img src="${personaje.image}" alt="${personaje.name}">

                    <div class="contenido-tarjeta">
                        <span class="badge"> ID: ${personaje.id}</span>

                        <h3>${personaje.name}</h3>

                        <p><strong> Especie: </strong> ${personaje.species} </p>
                    </div>
                </div>
            `;
    });

    contenedorPersonajes.innerHTML = html;

}

function mostrarPersonajesAssign() {
    let html = "";

    duplicado.forEach(personaje => {
        html += `
                <div class="tarjetaPersonaje">
                    <img src="${personaje.image}" alt="${personaje.name}">

                    <div class="contenido-tarjeta">
                        <span class="badge"> ID: ${personaje.id}</span>

                        <h3>${personaje.name}</h3>

                        <p><strong> Especie: </strong> ${personaje.species} </p>
                    </div>
                </div>
            `;
    });

    contenedorAssign.innerHTML = html;

}

function mostrarPersonajesEliminados() {
    let html = "";

    personajeEliminado.forEach(personaje => {
        html += `
                <div class="tarjetaPersonaje">
                    <img src="${personaje.image}" alt="${personaje.name}">

                    <div class="contenido-tarjeta">
                        <span class="badge"> ID: ${personaje.id}</span>

                        <h3>${personaje.name}</h3>

                        <p><strong> Especie: </strong> ${personaje.species} </p>
                    </div>
                </div>
            `;
    });

    contenedorPersonajesEliminados.innerHTML = html;

}

function agregarPersonajePush() {
    const nuevoPersonaje = {
        id: 999,
        name: "Persona agregado con push",
        species: "Desconocida",
        status: "Alive",
        image: "https://rickandmortyapi.com/api/character/avatar/19.jpeg"
    };

    personajes.push(nuevoPersonaje);
    mostrarPersonajes(personajes);
    resultadoPush.textContent = `Se agregó un personaje al final del array. Total de personajes: ${personajes.length}`;
    console.log("Array después de push:", personajes);
}

function eliminarPersonajePop() {
    const eliminado = personajes.pop();
    personajeEliminado.push(eliminado);
    mostrarPersonajes();
    mostrarPersonajesEliminados();
    resultadoPop.textContent = `Se elimino el ultimo personaje del array. Total de personajes: ${personajes.length}`;
    console.log("Array después del pop:", personajes);
}

function eliminarPersonajeShift() {
    const eliminado = personajes.shift();
    personajeEliminado.push(eliminado);
    mostrarPersonajes();
    mostrarPersonajesEliminados();
    resultadoShift.textContent = `Se elimino el primer personaje del array. Total de personajes: ${personajes.length}`;
}

function agregarPersonajeUnshift() {
    const personajeAgregado = personajes.unshift();
    const nuevoPersonaje = {
        id: 777,
        name: "Persona agregado con unshift",
        species: "Desconocida",
        status: "Alive",
        image: "https://rickandmortyapi.com/api/character/avatar/19.jpeg"
    };
    personajes.unshift(nuevoPersonaje);
    mostrarPersonajes();
    resultadoUnshift.textContent = `Se agrego un personaje al principio del array. Total de personajes: ${personajes.length}`;
}

function eliminarPersonajeSplice() {
    const eliminado = personajes.splice(-5, 5);
    personajeEliminado.push(...eliminado);
    mostrarPersonajes();
    mostrarPersonajesEliminados();
    resultadoSplice.textContent = `Se eliminaron los ultimos cinco elementos del array. Total de personajes: ${personajes.length}`;
}


function Keys() {
    const keys = Object.keys(personajes[0]);
    let html = "<ul>";
    keys.forEach(key => {
        html += `
            <li> ${key} </li>
        `;
    });

    html += "</ul>";

    contenedorObjetos.innerHTML = html;
}

function values(){
    const valores = Object.values(personajes[0]);
    let html = "<ul>";
    valores.forEach(valor => {
        html += `
            <li> ${valor} </li>
        `;
    });

    html += "</ul>";

    contenedorObjetos.innerHTML = html;
}

function entries() {
    const pares = Object.entries(personajes[0]);
    let html = "<ul>";
    pares.forEach(par => {
        html += `
            <li> ${par} </li>
        `;
    });

    html += "</ul>";

    contenedorObjetos.innerHTML = html;
}




function assign() {
    duplicado = Object.assign([], personajes);
    mostrarPersonajesAssign();

}



btnPush.addEventListener("click", agregarPersonajePush);
btnPop.addEventListener("click", eliminarPersonajePop);
btnShift.addEventListener("click", eliminarPersonajeShift);
btnUnshift.addEventListener("click", agregarPersonajeUnshift);
btnSplice.addEventListener("click", eliminarPersonajeSplice);
btnKeys.addEventListener("click", Keys);
btnValues.addEventListener("click", values);
btnEntries.addEventListener("click", entries);
btnAssign.addEventListener("click", assign);

consultarPersonajes();

