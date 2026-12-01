let notas = [8, 7, 9, 6, 10];

function somar() {

    let soma = 0;

    notas.forEach(function(nota) {

        soma = soma + nota;

    });

    document.getElementById("resultado").innerHTML =
        "Soma das notas: " + soma;
}