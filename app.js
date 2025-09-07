let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = numeroSecretoAleatorio();
let tentativas = 0;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute() {
   let chute = document.querySelector('input').value;

  if (isNaN(chute)) {
      exibirTextoNaTela('h1', 'Você deve digitar um número válido entre 1 e 10');
      return;
  }

  if (chute < 1 || chute > 10) {
      exibirTextoNaTela('h1', 'Você deve digitar um número entre 1 e 10');
      limparCampo();
      return;
  }

  tentativas++;

  if (chute == numeroSecreto) {
        let palavraTentativas = tentativas == 1 ? 'tentativa' : 'tentativas';
      exibirTextoNaTela('h1', `Você acertou! `);
      exibirTextoNaTela('p', `Parabéns! com ${tentativas} ${palavraTentativas}. Fim de jogo`);
      document.getElementById('reiniciar').removeAttribute('disabled');
  } else if (tentativas == 3) {
      exibirTextoNaTela('h1', `Suas tentativas acabaram. `);
      exibirTextoNaTela('p', `O número secreto era ${numeroSecreto}. Fim de jogo`);
      limparCampo();
      document.getElementById('reiniciar').removeAttribute('disabled');
  } else if (chute < numeroSecreto) {
      exibirTextoNaTela('h1', 'O número secreto é maior!');
      limparCampo();
  } else if (chute > numeroSecreto) {
      exibirTextoNaTela('h1', 'O número secreto é menor!');
      limparCampo();
  }
}

function numeroSecretoAleatorio() {
  let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return numeroSecretoAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido;
  }
}

function limparCampo() {
  let campo = document.querySelector('input');
  campo.value = '';
}

function reiniciarJogo() {
    numeroSecreto = numeroSecretoAleatorio();
    limparCampo();
    tentativas = 0;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}