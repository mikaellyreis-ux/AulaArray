let notas = [8, 7, 9, 6, 10];

function calcularMedia() {

    let soma = 0;

    notas.forEach(function(nota) {

        soma = soma + nota;

    });

    let media = soma / notas.length;

    document.getElementById("resultado").innerHTML =
        "Média das notas: " + media.toFixed(2);
}