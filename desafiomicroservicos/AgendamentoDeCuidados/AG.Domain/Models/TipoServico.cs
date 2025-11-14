using System;
using System.Runtime.Serialization;

namespace AG.Domain.Models
{
    public enum TipoServico
    {
        [EnumMember(Value = "Vacina")]
        Vacina, 
        [EnumMember(Value = "Banho")]
        Banho,
        [EnumMember(Value = "Tosa")]
        Tosa,
        [EnumMember(Value = "Consulta Veterinária")]
        ConsultaVeterinaria,
        [EnumMember(Value = "Medicação")]
        Medicacao
    }

    public static class EnumExtensions
    {
        public static string GetEnumMemberValue(this Enum value)
        {
            var field = value.GetType().GetField(value.ToString());
            var attribute = (EnumMemberAttribute)Attribute.GetCustomAttribute(field, typeof(EnumMemberAttribute));

            return attribute?.Value ?? value.ToString();
        }
    }
}