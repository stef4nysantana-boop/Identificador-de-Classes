import { Pessoa } from "./pessoaModel.js";

export class Aluno extends Pessoa {
    constructor(nome, cpf, id_aluno, matricula) {
        super(nome, cpf);
        this.id_aluno = id_aluno;
        this.matricula = matricula;
    }

    exibirDados() {
        super.exibirDados();
        console.log("Id Aluno:", this.id_aluno);
        console.log("Matrícula:", this.matricula);
    }
}