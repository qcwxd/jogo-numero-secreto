let nome;
let chute;
let numeroSecreto;
let tentativas = 0;

function saudar() {
    nome = document.getElementById('nome').value;
    document.getElementById('resultado').textContent = `Olá ${nome}, vamos jogar!`;

    numeroSecreto = Math.floor(Math.random() * 10) + 1;
    document.getElementById('areaJogo').style.display = 'block';
}

function jogar() {
    const chute = parseInt(document.getElementById('chute').value);
    tentativas++;
    document.getElementById('tentativas').textContent = tentativas;
    
    if (chute === numeroSecreto) {
        document.getElementById('mensagem').textContent = `Parabens ${nome}, voce acertou o numero secreto com ${tentativas}! tentativas`;
        document.getElementById('mensagem').style.color = 'green';
    } else {
        document.getElementById('mensagem').textContent = 'Errou! tente novamente...';
        document.getElementById('mensagem').style.color = 'red';
    }
}