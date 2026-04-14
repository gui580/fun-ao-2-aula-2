//Fxercicio 01
//Funçao que recebe uma string e retorna uma string

function gerarMensagem(nome) {
  return 'Olá, ' + nome + '! Bem vindo ao curso de Node.js';
}

let mensagem = gerarMensagem('Blly');
console.log(mensagem);

//Exercicio 02
//Funçao que recebe os dados de um aluno que retorna com um JSON tipo aluno
function criarAluno(nome, idade, curso, serie) {
  return {
    nomeDoAluno: nome,
    idadeDoAluno: idade,
    cursoDoAluno: curso,
    serieDoAluno: serie,
  };
}

let aluno = criarAluno('Billy', 13661, 'TDS', '2 ano');
console.log(aluno);
