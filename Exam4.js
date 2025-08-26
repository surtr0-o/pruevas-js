let usuario = prompt("Introduce tu nombre de usuario");
let contraseña = prompt("Introduce tu contraseña");

if (usuario === "admin" && contraseña === "0000") {
    document.getElementById("demo").innerHTML="Acceso concedido";
    document.getElementById("demo").style.color = "green";
    document.getElementById("demo").style.fontSize = "40px";
}

else {
    document.getElementById("demo").innerHTML="Acceso denegado";
    document.getElementById("demo").style.color = "red";
    document.getElementById("demo").style.fontSize = "40px";
}