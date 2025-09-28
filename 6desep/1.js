let frutas = ["manzana", "pera", "uva", "fresa"];

let i = 0 ;
while(i < frutas.length){
    
    document.getElementById("mostrar").innerHTML += (i + 1) + frutas[i] + "<br>";
    i++;
}