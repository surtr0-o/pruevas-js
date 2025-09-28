let coche = {
    marca: "Toyota",
    modelo: "Corolla",
    anio: 2020,
    color: "Rojo"
};

let carro = Object.values(coche);

for (let i = 0; i < Object.keys(coche).length; i++) {
    document.getElementById("recorrer").innerHTML += Object.keys(coche)[i] + ": " + carro[i] + "<br>";

}
