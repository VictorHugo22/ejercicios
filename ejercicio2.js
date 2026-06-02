



// arrays
// manejo de arrays
// .push .pop .unshift(x) shift() splice()

// spread operator

// objects
// manejo de obj
// .keys .values .entries .assign

// map y forEach

// arrow function
// this

// callbacks 







///PUSH



// persona = ["victor", "hugo", "de la cruz", "del angel"];

// console.log(persona);

// persona.push('victor'); //agrega un elemento mas al arreglo

// console.log(persona);

// persona.forEach(function(persona){console.log(persona)}); // recorrido por cada elemento del array

// persona.splice(2,1); // elimina el elemento siguiente del array indicado y la cantidad de elementos a eliminar.
// console.log(persona);

// const dato = persona.pop(); // elimina el ultimo elemento del arreglo
// console.log(dato); 

// persona.shift() // elimina el primer elemento del arreglo
// console.log(persona);

// persona.unshift('Juan'); // agrega un nuevo elemento al inicio del arreglo
// console.log(persona);





// const nums = [ 3, 7, 1, 9, 4];
// const frutas = ["manzana", "pera", "uva", "mango"];


// function recorrerN (array, index = 0){
//     if (index >= array.length) {
//         return 0;
//     }
//     return array[index] + recorrerN(array, index +1);
// }

// const suma = recorrerN(nums);

// console.log(suma);
// recorrerN(nums);


// frutas.push("sandia");
// console.log(frutas);

// frutas.shift();
// console.log(frutas);

// // nums.forEach(function(nums){
// //     console.log(nums);
// // })

// // nums *2
// // nuevo []

// const newArray = nums.map((n) => {
//     return n * 2;
// })

// console.log(newArray)
// console.log(nums)

// ! map => return

// frutas.splice(2,1);
// console.log(frutas)

// const frutas2 = frutas.splice(0,2);
// console.log(frutas2)

// const suma  = nums.reduce((contador, n) => contador + n, 0)

// console.log(suma)

// const filterNumbers = nums.filter((n) => n > 4)
// console.log(filterNumbers)













/// CLASES



// class Persona {
//     constructor(nombre, edad, sexo) {
//         this.nombre = nombre;
//         this.edad = edad;
//         this.sexo = sexo;
//     }
// }

// const Juan = new Persona("Juan Perez", 20, "Maculino");
// const Jose = new Persona("Jose Sacnhez", 21, "Maculino");



// class Carro {
//     constructor(marca, modelo, anio, propietario) {
//         this.marca = marca;
//         this.modelo = modelo;
//         this.anio = anio;
//         this.propietario = propietario;
//     }
// }

// const Carro1 = new Carro("Ford", "Mustang", "1998", Juan);

// console.log(Carro1);


// class Producto{
//     constructor(Nombre, Precio){
//         this.nombre = Nombre;
//         this.precio = Precio;
//     }
//     aumentarPrecio() {
//         console.log(`El precio de ${this.nombre} a aumentado a ${this.precio + 3}`);
//     }
// }


// const Productos = [
//     new Producto("Coca-cola", 20),
//     new Producto("Pepsi", 19),
//     new Producto("Adobadas", 18),
//     new Producto("Donitas", 23),
// ];


// Productos.forEach((producto) => {
//     console.log(producto);
//     producto.aumentarPrecio();
// });


// Productos.map((p) => {
//     console.log(p);
// })




// OBJETOS



// object.keys() ----- Obtener los nombres de las propiedades del objeto.

const persona = {
    nombre: "Juan",
    edad: 20,
    ciudad: "CDMX",
};

const claves = Object.keys(persona);
console.log("El nombre de las propiedades de persona son: ", claves);

// claves.forEach((clave) => {
//     console.log(persona[clave])
// });

// claves.map((c) => {
//     console.log(persona);
// })

const valores = Object.values(persona);
console.log("El valor de las propiedades en persona son: ", valores);

const datos = Object.entries(persona);
console.log(datos);









