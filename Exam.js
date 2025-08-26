const años = parseInt(prompt("¿cuantos años tienes?"));

if (años >= 18) {
    document.getElementById("demo").innerHTML="tu si puedes";
}
else {
    document.getElementById("demo").innerHTML="eres pequeño, vete";
}