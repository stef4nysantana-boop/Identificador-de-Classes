import { Pessoa } from "./pessoaModel.js";

export class Professor extends Pessoa {
    constructor(nome, cpf, id_professor, especialidade) {
        super(nome, cpf);
        this.id_professor = id_professor;
        this.especialidade = especialidade;
    }

    exibirDados() {
        super.exibirDados();
        console.log("Id Professor:", this.id_professor);
        console.log("Especialidade:", this.especialidade);
    }
}