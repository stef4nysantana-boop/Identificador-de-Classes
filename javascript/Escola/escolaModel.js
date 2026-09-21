export class Escola {
    constructor(id_escola, nome) {
        this.id_escola = id_escola;
        this.nome = nome;
    }

    exibirDados() {
        console.log("Id da Escola:", this.id_escola);
        console.log("Nome da Escola:", this.nome);
    }
}