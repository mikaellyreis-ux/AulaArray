let numeros = [10, 20, 30];

function listar() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    numeros.forEach(function(numero) {

        lista.innerHTML += "<li>" + numero + "</li>";

    });
}