import { Raca } from './raca.model';

export class PetDTO {
    id: number;
    racaId: number;
    nome: string;
    especie: string;
    tutor: string;
    emailTutor: string;
    racaNome: string;
    dataNascimento: string;
    idade: string;
    peso: number;
    cor: string;
    descricao: string;
    imageUrl: string;
    raca: Raca;

    constructor(
        id: number,
        racaId: number,
        nome: string,
        especie: string,
        tutor: string,
        emailTutor: string,
        racaNome: string,
        dataNascimento: string,
        idade: string,
        peso: number,
        cor: string,
        descricao: string,
        imageUrl: string,
        raca: Raca
    ) {
        this.id = id;
        this.racaId = racaId;
        this.nome = nome;
        this.especie = especie;
        this.tutor = tutor;
        this.emailTutor = emailTutor;
        this.racaNome = racaNome;
        this.dataNascimento = dataNascimento;
        this.idade = idade;
        this.peso = peso;
        this.cor = cor;
        this.descricao = descricao;
        this.imageUrl = imageUrl;
        this.raca = raca;
    }
}