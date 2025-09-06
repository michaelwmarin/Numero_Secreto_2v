function numeroSecretoAleatorio() {
  return parseInt(Math.random() * 100) + 1;
}

function limparCampo() {
  let campo = document.querySelector('input');
  campo.value = '';
}

function exibirMensagemInicial() {
  exibirTextoNaTela('h1', 'Jogo do Número Secreto!');
  exibirTextoNaTela('p', 'Descubra o número secreto entre 1 e 100!');
}
let numeroSecreto = numeroSecretoAleatorio();
let tentativas = 0;

function exibirTextoNaTela(tag, texto) {
   let campo = document.querySelector(tag);
   campo.innerHTML = texto;
}

exibirMensagemInicial();

function verificarChute() {
   let chute = document.querySelector('input').value;

  if (isNaN(chute)) {
      exibirTextoNaTela('h1', 'Você deve digitar um número válido entre 1 e 100');
      return;
  }

  if (chute < 1 || chute > 100) {
      exibirTextoNaTela('h1', 'Você deve digitar um número entre 1 e 100');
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

function reiniciarJogo() {
  tentativas = 0;
  numeroSecreto = numeroSecretoAleatorio();
  exibirMensagemInicial();
  limparCampo();
  document.getElementById('reiniciar').disabled = true;
}