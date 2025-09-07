# 🔮 Jogo do Número Secreto

Um jogo de adivinhação desenvolvido com JavaScript, HTML e CSS, onde o objetivo é descobrir um número secreto em um número limitado de tentativas. Este projeto foi desenvolvido como parte de um estudo em Lógica de Programação, aplicando diversos conceitos fundamentais.

## 🚀 Deploy do Projeto

O projeto foi publicado e pode ser acessado através do link abaixo:

[**Acessar o Jogo do Número Secreto**]([Site](https://numero-secreto-2v.vercel.app/))

*(Substitua o link acima pelo link gerado no Vercel ou GitHub Pages)*

## 📜 Descrição do Projeto

Este jogo desafia o jogador a adivinhar um número secreto gerado aleatoriamente entre 1 e 10. O jogador tem um máximo de 3 tentativas para acertar o número. A cada chute, o sistema informa se o número secreto é maior ou menor, guiando o jogador até a resposta correta ou até que suas chances acabem. Ao final da partida, o jogador pode optar por iniciar um "Novo Jogo".

## ✨ Funcionalidades

* **Geração de Números Aleatórios:** Um novo número secreto é gerado a cada partida.
* **Limite de Tentativas:** O jogador possui 3 tentativas para adivinhar o número.
* **Feedback Interativo:** O sistema informa se o chute do jogador é maior ou menor que o número secreto.
* **Acessibilidade com Voz:** O jogo utiliza a Web Speech API para ler as mensagens e instruções em voz alta, em português.
* **Sistema de Reinício:** Permite que o jogador inicie uma nova partida facilmente após o término da anterior.
* **Design Responsivo:** A interface se ajusta para telas menores, escondendo elementos visuais não essenciais para garantir a jogabilidade.

## 🎯 Principais Aprendizados

Durante o desenvolvimento deste projeto, os seguintes conceitos foram aplicados e aprofundados:

* **Funções e Manipulação do DOM:** Utilização de funções em JavaScript (`verificarChute`, `reiniciarJogo`) para estruturar o código e manipular dinamicamente os elementos HTML, alterando textos e estados dos botões na tela.
* **Lógica de Programação:** Aplicação de condicionais (`if/else`) e operadores ternários para criar a mecânica central do jogo e fornecer feedback dinâmico.
* **Uso de Listas (Arrays):** Implementação de uma lista para armazenar os números já sorteados, evitando a repetição em partidas consecutivas e melhorando a experiência de jogo.
* **Manipulação de Strings e Números:** Tratamento de dados para exibir mensagens dinâmicas, como a contagem de tentativas no singular ou plural.
* **Publicação de Projetos:** Prática com versionamento de código no **GitHub** e publicação do projeto na web utilizando o **Vercel**.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Utilizado para a estrutura básica da página do jogo.
* **CSS3:** Responsável por toda a estilização, incluindo o fundo em gradiente, layout e responsividade.
* **JavaScript:** Implementa toda a lógica do jogo, como a geração de números, verificação de chutes, manipulação do DOM e a funcionalidade de voz.
* **Web Speech API:** Integrada para fornecer as respostas e instruções por meio de síntese de voz.
* **Google Fonts:** As fontes 'Chakra Petch' e 'Inter' foram utilizadas para compor o estilo visual do jogo.

## 🚀 Como Executar o Projeto

1.  Faça o download ou clone o repositório.
2.  Abra o arquivo `index.html` em seu navegador de preferência.
3.  Pronto! Divirta-se jogando.