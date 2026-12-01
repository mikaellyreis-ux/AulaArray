let nomes = ["Ana", "Pedro", "Maria", "Lucas", "Julia"];

function localizar() {

    let nome = document.getElementById("nome").value;

    let encontrado = nomes.find(function(item) {

        return item === nome;

    });

    if (encontrado !== undefined) {

        document.getElementById("resultado").innerHTML =
            "Nome encontrado: " + encontrado;

    } else {

        document.getElementById("resultado").innerHTML =
            "Nome não encontrado!";

    }
}