using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace PetService.DTO
{
    public class PetDTO
    {
        public string Nome {get;set;}
        public string Especie {get;set;}
        public string Tutor {get;set;}
        public string EmailTutor {get;set;}
        public string Raca {get;set;}
        [DataType(DataType.Date)]
        public DateTime DataNascimento {get;set;}
        public decimal Peso {get;set;}
        public string Cor {get;set;}
        public string Descricao {get;set;}
    }
}