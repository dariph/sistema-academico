# Sistema Acadêmico - Lógica e POO com JavaScript

## 1. Sobre o Projeto

Olá! Este repositório contém um projeto prático de um **Sistema Acadêmico Simplificado**. Desenvolvi esta aplicação com o objetivo principal de treinar a lógica de programação e aplicar os conceitos clássicos de Orientação a Objetos (POO).

Como meu foco de estudos é o desenvolvimento Back-end (especialmente com Java), achei um excelente exercício utilizar as classes do JavaScript (ES6+) para replicar a mesma estrutura lógica que eu usaria no lado do servidor, mas agora conectando isso diretamente a uma interface de usuário no Front-end.

## 2. Funcionalidades

O sistema possui uma interface simples onde é possível:

- Cadastrar o nome do aluno.
- Selecionar o nível de ensino (Graduação ou Pós-Graduação).
- Inserir duas notas.
- Calcular automaticamente a média e exibir na tela se o aluno foi Aprovado ou Reprovado, aplicando regras de negócio diferentes dependendo do nível de ensino selecionado.

## 3. Conceitos de Orientação a Objetos (POO) Aplicados

O grande diferencial deste projeto está por trás da interface, no arquivo `script.js`. Apliquei os seguintes pilares da Orientação a Objetos:

- **Classes e Objetos:** Criação de uma classe base chamada `Aluno` contendo os atributos comuns (nome, nota1, nota2) e o método genérico para calcular a média.
- **Herança:** Criação das subclasses `AlunoGraduacao` e `AlunoPosGraduacao`, que herdam os atributos e métodos da superclasse `Aluno` utilizando a palavra-chave `extends` e a função `super()`.
- **Polimorfismo:** O método `verificarStatus()` foi sobrescrito nas subclasses para se comportar de maneira diferente. Para alunos de graduação, a média para aprovação é 7. Para alunos de pós-graduação, o nível de exigência sobe e a média para aprovação é 8.

## 4. Tecnologias Utilizadas

- **HTML5:** Estruturação do formulário de entrada de dados e da tabela de resultados.
- **CSS3:** Estilização limpa e responsiva da interface, utilizando cores (verde e vermelho) para facilitar a visualização visual do status de aprovação.
- **JavaScript (Vanilla):** Manipulação do DOM (Document Object Model) para capturar os dados digitados, instanciar os objetos de acordo com a regra de negócio e renderizar os resultados na tabela dinamicamente.

## 5. Como Executar

O projeto não possui dependências externas. Para testar:

1. Faça o download ou clone este repositório.
2. Certifique-se de que os arquivos `index.html`, `style.css` e `script.js` estejam no mesmo diretório.
3. Dê um duplo clique no arquivo `index.html` para abri-lo no seu navegador web.
4. Preencha o formulário, clique no botão e veja a lógica de POO funcionando na prática!
