const dia = parseInt(prompt("qué día es hoy? (1-7)"));


switch(dia) {
    case 1:
        document.getElementById("demo").innerHTML= "es lunes";;
        break;
    case 2:
        document.getElementById("demo").innerHTML = "es martes"; 
        break;
    case 3:
        document.getElementById("demo").innerHTML = "es miércoles";
        break;
    case 4:
        document.getElementById("demo").innerHTML = "es jueves";
        break;
    case 5:
        document.getElementById("demo").innerHTML = "es viernes";
        break;
    case 6:
        document.getElementById("demo").innerHTML = "es sábado";
        break;
    case 7:
        document.getElementById("demo").innerHTML = "es domingo";
        break;  
    default:
        document.getElementById("demo").innerHTML = "no es un día válido pendejo solo hay 7 en una semana";
}

