export class Notificacao {
    id: number;
    dataHora: string;
    mensagem: string;
    lida: boolean;
    status: string;
    petId: number;
    agendamentoId: number;

    constructor(
        id: number,
        dataHora: Date,
        mensagem: string,
        lida: boolean,
        status: string,
        petId: number,
        agendamentoId: number
    ) {
        this.id = id;
        this.dataHora = this.formatarData(dataHora);
        this.mensagem = mensagem;
        this.lida = lida;
        this.status = status;
        this.petId = petId;
        this.agendamentoId = agendamentoId;
    }

    public formatarData(data: Date): string {
        const dataUTC = new Date(data);

        // Converte manualmente para o fuso de São Paulo
        const dataSP = new Date(dataUTC.getTime() - dataUTC.getTimezoneOffset() * 60000); 
    
        return dataSP.toLocaleString('pt-BR', {
            timeZone: "America/Sao_Paulo",
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }
}