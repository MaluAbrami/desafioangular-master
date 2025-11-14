export class Pet {
    nome: string;
    especie: string;
    tutor: string;
    emailTutor: string;
    raca: string;
    dataNascimento: string;
    peso: number;
    cor: string;
    descricao: string;

    constructor(
        nome: string,
        especie: string,
        tutor: string,
        emailTutor: string,
        raca: string,
        dataNascimento: string,
        peso: number,
        cor: string,
        descricao: string
    ) {
        this.nome = nome;
        this.especie = especie;
        this.tutor = tutor;
        this.emailTutor = emailTutor;
        this.raca = raca;
        this.dataNascimento = dataNascimento;
        this.peso = peso;
        this.cor = cor;
        this.descricao = descricao;
    }
}