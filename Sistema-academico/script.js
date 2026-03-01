// 1. CLASSE BASE (Superclasse)
class Aluno {
  constructor(nome, nota1, nota2) {
    this.nome = nome;
    this.nota1 = parseFloat(nota1);
    this.nota2 = parseFloat(nota2);
  }

  calcularMedia() {
    return (this.nota1 + this.nota2) / 2;
  }

  // Método que sofrerá Polimorfismo nas classes filhas
  verificarStatus() {
    return "Indefinido";
  }
}

// 2. HERANÇA: Classe AlunoGraduacao herda de Aluno
class AlunoGraduacao extends Aluno {
  constructor(nome, nota1, nota2) {
    super(nome, nota1, nota2);
    this.nivel = "Graduação";
  }

  // POLIMORFISMO: Sobrescreve o método com a regra da Graduação (Média >= 7)
  verificarStatus() {
    if (this.calcularMedia() >= 7) {
      return "Aprovado";
    } else {
      return "Reprovado";
    }
  }
}

// 3. HERANÇA: Classe AlunoPosGraduacao herda de Aluno
class AlunoPosGraduacao extends Aluno {
  constructor(nome, nota1, nota2) {
    super(nome, nota1, nota2);
    this.nivel = "Pós-Graduação";
  }

  // POLIMORFISMO: Sobrescreve o método com a regra da Pós-Graduação (Média >= 8)
  verificarStatus() {
    if (this.calcularMedia() >= 8) {
      return "Aprovado";
    } else {
      return "Reprovado";
    }
  }
}

// --- INTEGRAÇÃO COM O FRONT-END (DOM) ---

const formulario = document.getElementById("form-aluno");
const listaAlunos = document.getElementById("lista-alunos");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // Captura os valores digitados
  const nome = document.getElementById("nome").value;
  const tipo = document.getElementById("tipo").value;
  const nota1 = document.getElementById("nota1").value;
  const nota2 = document.getElementById("nota2").value;

  let novoAluno;

  // Instancia o objeto correto dependendo da seleção do usuário
  if (tipo === "graduacao") {
    novoAluno = new AlunoGraduacao(nome, nota1, nota2);
  } else {
    novoAluno = new AlunoPosGraduacao(nome, nota1, nota2);
  }

  // Coleta os resultados processados pelas classes
  const media = novoAluno.calcularMedia().toFixed(1);
  const status = novoAluno.verificarStatus();

  // Define a classe CSS para a cor (Verde ou Vermelho)
  const classeCor = status === "Aprovado" ? "aprovado" : "reprovado";

  // Cria uma nova linha na tabela do HTML
  const novaLinha = document.createElement("tr");
  novaLinha.innerHTML = `
        <td>${novoAluno.nome}</td>
        <td>${novoAluno.nivel}</td>
        <td>${media}</td>
        <td class="${classeCor}">${status}</td>
    `;

  // Adiciona a linha na tabela
  listaAlunos.appendChild(novaLinha);

  // Limpa o formulário para o próximo cadastro
  formulario.reset();
  document.getElementById("nome").focus();
});
