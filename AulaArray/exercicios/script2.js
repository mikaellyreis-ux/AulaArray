let nomes = ["Ana", "Pedro", "Maria", "Lucas", "Julia"];

function listar() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    nomes.forEach(function(nome) {

        lista.innerHTML += "<li>" + nome + "</li>";

    });
}