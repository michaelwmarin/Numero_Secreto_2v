let titulo = document.querySelector('h1');
titulo.innerHTML = 'Número Do Secreto!';

let paragrafo = document.querySelector('p');
paragrafo.innerHTML = 'Descubra o número secreto entre 1 e 100!';

let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0; 