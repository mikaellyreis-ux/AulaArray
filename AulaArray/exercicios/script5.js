let nomes = ["Ana", "Pedro", "Maria", "Lucas", "Julia"];

nomes.push("Carlos");
nomes.push("Beatriz");

function listar() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    nomes.forEach(function(nome) {

        lista.innerHTML += "<li>" + nome + "</li>";

    });

    document.getElementById("quantidade").innerHTML =
        "Quantidade de nomes: " + nomes.length;
}

function excluir() {

    nomes.pop();

    listar();
}