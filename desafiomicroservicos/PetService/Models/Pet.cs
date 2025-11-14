using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.Net.Http.Headers;

namespace PetService.Models
{
    public class Pet
    {
        public int Id {get;set;}
        public int RacaId {get;set;}
        public string Nome {get;set;}
        public string Especie {get;set;}
        public string Tutor {get;set;}
        public string EmailTutor {get;set;}
        public string RacaNome {get;set;}
        [DataType(DataType.Date)]
        public DateTime DataNascimento {get;set;}
        [NotMapped]
        public string Idade => CalcularIdade();
        public decimal Peso {get;set;}
        public string Cor {get;set;}
        public string Descricao {get;set;}
        public string ImageUrl {get;set;}
        public virtual Raca Raca {get;set;}

        private string CalcularIdade()
        {
            DateTime dataHoje = DateTime.Today;

            int anos = dataHoje.Year - DataNascimento.Year;
            int meses = dataHoje.Month - DataNascimento.Month;

            if(meses < 0)
            {
                anos--;
                meses += 12;
            }

            if(anos > 1 && meses > 1) 
            {
                return $"{anos} anos e {meses} meses";
            }
            else if(anos > 1 && meses <= 1)
            {
                return $"{anos} anos e {meses} mês";
            }
            else if(anos <= 1 && meses > 1)
            {
                return $"{anos} ano e {meses} meses";
            }
            else
            {
                return $"{anos} ano e {meses} mês";
            }
        }
    }
}