const frutas = [];
// Agregar elementos al inicio del array
let mazana = frutas.push("manzana");
let pera = frutas.push("pera");
// Agregar elementos al final del array
let banana = frutas.unshift("banana");
let durazno = frutas.unshift("durazno");

document.getElementById("mostrar").innerHTML = frutas + "<br>";

for (let i = 0; i < frutas.length; i++) {
    document.getElementById("recorrer").innerHTML = frutas + "<br>";
}

for (let i = 0; i < frutas.length; i++) {
    document.getElementById("buscar").innerHTML += i +  frutas[i] + "<br>";
}