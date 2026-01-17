

const gerarNumber = parseInt(Math.random() * 100) + 1;
const resultado = document.getElementById("resultado");
let maxTentativas = 6;
let tentativas = 0;
const msn = document.getElementById("menssagem");


console.log(gerarNumber)


function total() {
    const chute = document.getElementById("chute").value;
    tentativas++;

    if (!chute || chute < 1 || chute > 100) {
        resultado.style.color = "red";
        resultado.innerText = "VOCÊ DIGITOU UM VALOR INCORRETO!!!";
        return;

    }
   if (tentativas >= 7) {
    resultado.innerText = "GAME OVER";
     msn.style.color = "violet";
        msn.innerText = "TENTATIVAS RESTANTES:  " + 0;
        location.reload();
    return;
   }

    if (chute > gerarNumber) {
        resultado.style.color = "orange"
        resultado.innerText = "QUE PENA, O NUMERO QUE ESTA PROCURANDO É MENOR QUE O DIGITADO.  " + " ERROS  " + tentativas;

    }
    else if (chute < gerarNumber) {
         resultado.style.color = "orange"
        resultado.innerText = "QUE PENA, O NUMERO SECRETO É MAIOR QUE O DIGITADO.  " + " ERROS " + tentativas;

    }


    else {
        resultado.style.color = "green"
        resultado.innerText = "PARABENS VOCE ACERTOU!!!!"
    }

    if (chute > gerarNumber) {
        msn.style.color = "violet"
        msn.innerText = "TENTATIVAS RESTANTES:  " + maxTentativas--;
        return;
    }
    else  (chute < gerarNumber)
         msn.style.color = "violet"
        msn.innerText = "TENTATIVAS RESTANTES:  " + maxTentativas--;
    return;

  

}

