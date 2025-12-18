const frutas = [
    "peras", 
    "manzana", 
    "platano", 
    "naranja"
]
//for (let i = 0; i < frutas.length; i++) {
//    console.log(frutas[i])
//} 

// UDEMY - FERNANDO HERRERA CURSO GRATUITO DE VS CODE

// frutas.forEach((fruta) => {
//     console.log(fruta)
// })

// permite recorrer elmentos del arreglo con un colback
/* const frutasUppercase = frutas.map((fruta) => {
    const frutasUppercase = fruta.toUpperCase() // Permite representar el texto en mayuscula
    return frutasUppercase
});
 console.log({frutas, frutasUppercase}); */

//

/* const resPush = frutas.push("mandarina") //Añade una nueva fruta y nos da la extensión del nuevo arreglo
console.log({frutas, resPush}) //imprime el erreglo frutas y el nuevo
const resPop = frutas.pop()  // elimina el ultim agregado
console.log({frutas, resPop}) */

//Usando metodo filter

/*const nombresLargos = frutas.filter((fruta)=> fruta.length > 5) //imprime las frutas cuyo extension de caracteres rebasa de los 5 caracteres
console.log(nombresLargos)*/

// usandi find

console.log(frutas.findIndex((fruta) => fruta.length < 10))

// Para documentación de calidad buscar js/array/findIndex mdn



// JSON -> JavaScrip Object Notation

const persona ={
    nombre: "Julio",
    apellidoPaterno: "",
    apellidoMaterno: "",
    edad: 20,

}

//El JSON es alternativa del XML 