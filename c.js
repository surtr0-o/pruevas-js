const aleatorio = Math.floor(Math.random() * 10) + 1;
const intento = parseInt(prompt("Adivina el número entre 1 y 10:"));

if (intento === aleatorio) {
    document.getElementById("demo").innerHTML = aleatorio + " ganaste";
    document.querySelector("#demo").style.color = "green";
}

else {
    document.getElementById("demo").innerHTML = aleatorio + " perdiste"
    document.querySelector("#demo").style.color = "red";
}