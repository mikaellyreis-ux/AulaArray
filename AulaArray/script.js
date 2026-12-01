let funcionarios = [];

function cadastrar() {
    let nome = document.getElementById("nome").value.trim();
    if (nome === "") {
        alert("Digite um nome");
        return;
    }
    funcionarios.push(nome);
    document.getElementById("nome").value = "";
    listar();
}

function excluir() {
    if (funcionarios.length === 0) {
        alert ("Não existem funcionarios");
        return;
    }
    funcionarios.pop();
    listar();
}
function listar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    funcionarios.forEach(function(funcionario) {
        let item = document.createElement("li");
        item.textContent = funcionario;
        lista.appendChild(item);
    });
    document.getElementById("total").textContent = 
        "Total de funcionários: " + funcionarios.length; 
}