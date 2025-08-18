// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
var amigos = [];

function agregarAmigo() {
    var nombreAmigo = document.getElementById("amigo").value;
    document.getElementById("listaAmigos").innerHTML = "";
    if (nombreAmigo === "") {
        alert("Por favor, ingresa un nombre de amigo.");
    }
    else if (nombreAmigo !== "") {
        amigos.push(nombreAmigo);
        document.getElementById("amigo").value = "";
    }
    for (var i = 0; i < amigos.length; i++) {
        document.getElementById("listaAmigos").innerHTML += "<li>" + amigos[i] + "</li>";
    }
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Necesitas al menos dos amigos para hacer un sorteo.");
        return;
    }
    var ganador = amigos[Math.floor(Math.random() * amigos.length)];
    document.getElementById("resultado").innerHTML = "El ganador del sorteo es: " + ganador;
    document.getElementById("listaAmigos").innerHTML = "";
    amigos = [];
}
