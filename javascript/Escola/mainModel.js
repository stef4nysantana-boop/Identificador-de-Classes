import { Escola } from "./escolaModel.js";
import { Pessoa } from "./pessoaModel.js";
import { Aluno } from "./alunoModel.js";
import { Professor } from "./professorModel.js";
import { Turma } from "./turmaModel.js";
import { Disciplina } from "./disciplinaModel.js";

// Instanciando apenas um objeto de cada classe:
const escolaEstadual = new Escola(1, "Escola Estadual João da Silva");
const pessoa1 = new Pessoa("Ana Paula", "123.456.789-00");
const aluno1 = new Aluno("Lucas Gabriel", "111.222.333-44", 1, "A202601");
const professor1 = new Professor("Roberto Santos", "555.666.777-88", 1, "Matemática");
const turma1 = new Turma(1, "3º Ano A", 2026);
const disciplina1 = new Disciplina(1, "Matemática", "80h");

// Exibindo os dados de cada objeto instanciado:
console.log("--- Escola:");
escolaEstadual.exibirDados();

console.log("\n--- Pessoa:");
pessoa1.exibirDados();

console.log("\n--- Aluno:");
aluno1.exibirDados();

console.log("\n--- Professor:");
professor1.exibirDados();

console.log("\n--- Turma:");
turma1.exibirDados();

console.log("\n--- Disciplina:");
disciplina1.exibirDados();