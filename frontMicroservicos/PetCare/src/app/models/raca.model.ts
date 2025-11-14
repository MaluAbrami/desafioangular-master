export class Raca {
    id: number;
    raca_Id: string;
    especie: string;
    nome: string;
    expectativa_De_Vida: string;
    temperamento: string;
    origem: string;

    constructor(
        id: number,
        raca_Id: string,
        especie: string,
        nome: string,
        expectativa_De_Vida: string,
        temperamento: string,
        origem: string
    ) {
        this.id = id;
        this.raca_Id = raca_Id;
        this.especie = especie;
        this.nome = nome;
        this.expectativa_De_Vida = expectativa_De_Vida;
        this.temperamento = temperamento;
        this.origem = origem;
    }
}