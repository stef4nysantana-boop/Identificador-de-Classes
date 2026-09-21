export class Turma {
    constructor(id_turma, nomeTurma, anoLetivo) {
        this.id_turma = id_turma;
        this.nomeTurma = nomeTurma;
        this.anoLetivo = anoLetivo;
    }

    exibirDados() {
        console.log("Id Turma:", this.id_turma);
        console.log("Nome da Turma:", this.nomeTurma);
        console.log("Ano Letivo:", this.anoLetivo);
    }
}