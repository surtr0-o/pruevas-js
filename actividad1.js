let CarroElados = ["vainilla", "chocolate", "fresa", "mango", "coco", "menta", "oreo", "pistacho", "tiramisu", "arequipe"];


let comprar = prompt("¿Qué sabor de helado desea comprar? los disponibles son: " + CarroElados);
let Elado = CarroElados.indexOf(comprar);
let EladoComprado = CarroElados.splice(Elado, 1);

document.getElementById("demo").innerHTML = "El sabor de helado que usted compró es: " + comprar + ". Los sabores restantes son: " + CarroElados;