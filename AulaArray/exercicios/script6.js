let produtos = ["Arroz", "Feijão", "Leite", "Café", "Açúcar"];

function listar() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    produtos.forEach(function(produto) {

        lista.innerHTML += "<li>" + produto + "</li>";

    });
}   