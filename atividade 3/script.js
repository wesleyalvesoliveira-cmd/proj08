const numeroSecreto = 7;
let palpite;
let tentativas = 0;

do {
    palpite = parseInt(prompt("Adivinhe o número secreto (entre 1 e 10):"));
    tentativas++;

    if (palpite !== numeroSecreto) {
        alert("Errado! Tente novamente.");
    }
} while (palpite !== numeroSecreto);

alert(`Parabéns! Você acertou em ${tentativas} tentativas.`);