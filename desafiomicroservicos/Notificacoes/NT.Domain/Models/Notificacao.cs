using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace NT.Domain.Models
{
    public class Notificacao
    {
        public int Id { get; set; }
        public DateTime DataHora { get; set; }
        public string Mensagem { get; set; }
        public bool Lida { get; set; }
        public string Status { get; set; }
        public int PetId { get; set; }
        public int AgendamentoId { get; set;}

        public Notificacao(DateTime dataHora, string mensagem, bool lida, string status, int petId, int agendamentoId)
        {
            DataHora = dataHora;
            Mensagem = mensagem;
            Lida = lida;
            Status = status;
            PetId = petId;
            AgendamentoId = agendamentoId;
        }
    }
}