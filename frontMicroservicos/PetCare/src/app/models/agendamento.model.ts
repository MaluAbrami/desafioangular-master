export class Agendamento {
    petId: number;
    tipoServico: string;
    dataHora: string;
    observacoes: string;

    constructor(
        petId: number,
        tipoServico: string,
        dataHora: string,
        observacoes: string
    ) {
        this.petId = petId;
        this.tipoServico = tipoServico;
        this.dataHora = dataHora;
        this.observacoes = observacoes;
    }
}