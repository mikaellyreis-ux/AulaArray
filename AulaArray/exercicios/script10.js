let produtos = [];

function cadastrar() {
    let nome = document.getElementById("nome").value.trim();
    if (nome === "") {
        alert("Digite um nome");
        return;
    }
    produtos.push(nome);
    document.getElementById("nome").value = "";
    listar();
}

function excluir() {
    if (produtos.length === 0) {
        alert ("Não existem produtos");
        return;
    }
    produtos.pop();
    listar();
}
function listar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    produtos.forEach(function(produto) {
        let item = document.createElement("li");
        item.textContent = produto; 
        lista.appendChild(item);
    });
    document.getElementById("total").textContent = 
        "Total de produtos: " + produtos.length; 
}