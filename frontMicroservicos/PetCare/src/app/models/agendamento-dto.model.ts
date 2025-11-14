import { PetDTO } from "./pet-dto.model";

export class AgendamentoDTO {
    id: number;
    petId: number;
    tipoServico: string;
    data: string;
    hora: string;
    observacoes: string;
    automatico: boolean;
    status: string;
    pet: PetDTO;
    dataHora: string;

    constructor(
        id: number,
        petId: number,
        tipoServico: string,
        observacoes: string,
        automatico: boolean,
        status: string,
        pet: PetDTO,
        dataHora: string
    ) {
        this.id = id;
        this.petId = petId;
        this.tipoServico = tipoServico;
        this.observacoes = observacoes;
        this.automatico = automatico;
        this.status = status;
        this.pet = pet;
        this.dataHora = dataHora;

        const dataObj = new Date(dataHora);
        this.data = this.formatarData(dataObj);
        this.hora = this.formatarHora(dataObj);
    }

    private formatarData(data: Date): string {
        const dia = String(data.getUTCDate()).padStart(2, '0');
        const mes = String(data.getUTCMonth() + 1).padStart(2, '0');
        const ano = data.getUTCFullYear();
        return `${dia}/${mes}/${ano}`;
    }

    private formatarHora(data: Date): string {
        const horas = String(data.getHours()).padStart(2, '0');
        const minutos = String(data.getMinutes()).padStart(2, '0');
        return `${horas}:${minutos}`;
    }
}