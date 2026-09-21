export class Disciplina {
    constructor(id_disciplina, nomeDisciplina, cargaHoraria) {
        this.id_disciplina = id_disciplina;
        this.nomeDisciplina = nomeDisciplina;
        this.cargaHoraria = cargaHoraria;
    }

    exibirDados() {
        console.log("Id Disciplina:", this.id_disciplina);
        console.log("Nome da Disciplina:", this.nomeDisciplina);
        console.log("Carga Horária:", this.cargaHoraria);
    }
}