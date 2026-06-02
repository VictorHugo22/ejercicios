// // // const numeros = [1, 2, 3];

// // // const resultado = numeros.map((numero1) => {
// // //     return numero1 * 3;
// // // });

// // // const numeroF = numeros.find((numero2) => numero2 === 3);

// // // console.log(numeros);
// // // console.log(resultado);
// // // console.log(numeros[2]);
// // // console.log(numeroF);


// // const numeros = [10, 20, 30];

// // const resultado = numeros.map((numero, index) => {
// //   return `El número ${numero} está en la posición ${index}`;
// // });

// // console.log(resultado);


// // const productos = [
// //   { nombre: "Mouse", precio: 200 },
// //   { nombre: "Teclado", precio: 500 },
// //   { nombre: "Monitor", precio: 3000 }
// // ];

// // const productosConIVA = productos.map((producto) => {
// //   return {
// //     nombre: producto.nombre,
// //     precio: producto.precio,
// //     precioConIVA: producto.precio * 1.16
// //   };
// // });

// // console.log(productosConIVA);

// console.log("Inicio");

// const numero = 20;

// try {
//     let resultado = numero * 2;
//     console.log(resultado);

// } catch (error) {
//     console.log(error);
// } finally {
//     console.log("Finally siempre se ejecuta.")
// }

// console.log("Fin");

const prompt = require("prompt-sync")();

const usuarios = [
    {
        user: "victor@digital.com",
        psswrd: "hugo",
        name: "Victor",
    },
    {
        user: "hugo@digital.com",
        psswrd: "victor",
        name: "Hugo",
    },
    {
        user: "angel@digital.com",
        psswrd: "cruz",
        name: "Angel",
    }
];



function buscarUsuario(user) {
    const usuarioEncontrado = usuarios.find((usuario) => {
        return usuario.user === user;
    });

    return usuarioEncontrado;
}

function validarContra(pssUser, psswrd) {
    if (pssUser !== psswrd) {
        throw new Error("La contraseña es incorrecta.");
    }
}



function login(user, psswrd) {
    if (user == "") {
        throw new Error("El usuario es obligatorio");
    }

    if (psswrd == "") {
        throw new Error("La contraseña es obligatoria");
    }

    const usuarioEncontrado = buscarUsuario(user);

    if (!usuarioEncontrado) {
        throw new Error("Usuario no encontrado.");
    }

    validarContra(usuarioEncontrado.psswrd, psswrd);

    return usuarioEncontrado;

}


let loginCorrecto = false;
let intentos = 0;

while (!loginCorrecto && intentos < 3) {
    try {
        console.log("** =========================================================== **\n\n");
        const correoIngresado = prompt("Ingresa tu correo: ");
        const contraIngresada = prompt("Ingresa tu contraseña: ");

        const usuario = login(correoIngresado, contraIngresada);

        console.log(`Bienvenid@, ${usuario.name}`);
        loginCorrecto = true;

        console.log("\n\n** =========================================================== **");

    } catch (error) {
        intentos++;
        console.log("Error: ", error.message);
        console.log("Intentalo nuevamente.\n");
        
    }
}

if (intentos === 3) {
    console.log("** =========================================================== **\n\n");
    console.log("Has superado el numero maximo de intentos.");
}

console.log("Fin del programa.");

