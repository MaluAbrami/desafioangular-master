using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Threading.Tasks;
using AG.Domain.DTO;
using AG.Domain.Models;
using AG.Repository.Interfaces;
using AG.Service.Interfaces;
using Microsoft.Extensions.DependencyInjection;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;

namespace AG.Service.Services
{
    public class AgendamentoService : IAgendamentoService
    {
        private readonly HttpClient _httpClient;
        private readonly IAgendamentosRepository _repository;
        private readonly IServiceProvider _serviceProvider;

        public AgendamentoService(HttpClient httpClient, IAgendamentosRepository repository, IServiceProvider serviceProvider)
        {
            _httpClient = httpClient;
            _repository = repository;
            _serviceProvider = serviceProvider;
        }

        public async Task<Pet> BuscarInformacoesDoPet(int id)
        {
            HttpResponseMessage response = await _httpClient.GetAsync($"http://petservice_container:5001/api/Pet/{id}");

            if (response.IsSuccessStatusCode)
            {
                var jsonString = response.Content.ReadAsStringAsync().Result;

                JObject jsonObj = JObject.Parse(jsonString);
                JToken petToken = jsonObj["pet"]; // Pegando apenas o nó "pet", pois o Json retornado possui o nó "mensagem" também, portanto é preciso idenntificar apenas a parte que representa o Pet

                Pet pet = petToken.ToObject<Pet>();

                return pet;
            }
            else
            {
                throw new Exception($"O pet de id {id} não existe");
            }
        }

        public async Task<Agendamento> AdicionarAgendamento(AgendamentoDTO agendamentoDTO)
        {
            if (string.IsNullOrEmpty(agendamentoDTO.TipoServico) || agendamentoDTO.DataHora == DateTime.MinValue)
            {
                throw new ArgumentException("O campo tipo de serviço e data/hora são obrigatórios");
            }
            if (agendamentoDTO.PetId <= 0)
            {
                throw new ArgumentException("Id do pet informado é inválido");
            }

            bool parseSuccess = false;

            foreach (TipoServico tipoServico in Enum.GetValues(typeof(TipoServico)))
            {
                if (tipoServico.GetEnumMemberValue().Equals(agendamentoDTO.TipoServico, StringComparison.OrdinalIgnoreCase))
                {
                    parseSuccess = true;
                    break;
                }
            }

            if (parseSuccess)
            {
                try
                {
                    Pet pet = await BuscarInformacoesDoPet(agendamentoDTO.PetId);

                    Agendamento agendamento = new Agendamento()
                    {
                        PetId = pet.Id,
                        TipoServico = agendamentoDTO.TipoServico,
                        DataHora = agendamentoDTO.DataHora,
                        Observacoes = agendamentoDTO.Observacoes,
                        Automatico = false,
                        Status = "Confirmado",
                        Pet = pet
                    };

                    _repository.AdicionarAgendamento(agendamento);

                    var agendamentoMensageria = _serviceProvider.GetRequiredService<AgendamentoMensageriaService>();
                    agendamentoMensageria.EnviarMensagemParaNotificacao(agendamento);

                    return agendamento;
                }
                catch (Exception)
                {
                    throw;
                }
            }
            else
            {
                throw new ArgumentException("O tipo de serviço solicitado não existe");
            }
        }

        public async Task<List<Agendamento>> ListarAgendamentos()
        {
            List<Agendamento> agendamentos = _repository.ListarAgendamentos();

            foreach (Agendamento a in agendamentos)
            {
                a.Pet = await BuscarInformacoesDoPet(a.PetId);
            }

            return agendamentos;
        } 

        public async Task<List<string>> ListarHorariosDisponiveis(DateTime data)
        {
            List<Agendamento> agendamentos = _repository.ListarAgendamentos();
            List<Agendamento> agendamentosFiltrados = new List<Agendamento>();

            foreach (Agendamento a in agendamentos)
            {
                if(a.DataHora.Date == data.Date)
                {
                    a.Pet = await BuscarInformacoesDoPet(a.PetId);
                    agendamentosFiltrados.Add(a);
                    Console.WriteLine(a.DataHora);
                }
            }

            List<string> horariosDisponiveis = new List<string>
            {
                "08:00",
                "09:00",
                "10:00",
                "11:00",
                "13:00",
                "14:00",
                "15:00",
                "16:00",
                "17:00",
                "18:00"
            };

            if(agendamentosFiltrados.Count > 0)
            {
                foreach (Agendamento a in agendamentosFiltrados)
                {
                    horariosDisponiveis.Remove(a.DataHora.Hour.ToString("D2") + ":00");
                }
            }

            return horariosDisponiveis;
        }

        public async Task<Agendamento> BuscarPorId(int id)
        {
            if (id <= 0)
            {
                throw new ArgumentException("Id informado é inválido");
            }

            Agendamento agendamento = _repository.BuscarPorId(id);
            if (agendamento == null)
            {
                throw new KeyNotFoundException($"Não há nenhum agendamento cadastrado com o id {id}");
            }

            agendamento.Pet = await BuscarInformacoesDoPet(agendamento.PetId);

            return agendamento;
        }

        public async Task<Agendamento> AtualizarAgendamento(AgendamentoDTO agendamentoDTO, int id)
        {
            if (string.IsNullOrEmpty(agendamentoDTO.TipoServico) || agendamentoDTO.DataHora == DateTime.MinValue)
            {
                throw new ArgumentException("O campo tipo de serviço e data/hora são obrigatórios");
            }
            if (agendamentoDTO.PetId <= 0)
            {
                throw new ArgumentException("Id do pet informado é inválido");
            }

            bool parseSuccess = false;

            foreach (TipoServico tipoServico in Enum.GetValues(typeof(TipoServico)))
            {
                if (tipoServico.GetEnumMemberValue().Equals(agendamentoDTO.TipoServico, StringComparison.OrdinalIgnoreCase))
                {
                    parseSuccess = true;
                    break;
                }
            }

            if (parseSuccess)
            {
                Agendamento agendamento = _repository.BuscarPorId(id);
                if (agendamento == null)
                {
                    throw new KeyNotFoundException($"Não há nenhum agendamento cadastrado com o id {id}");
                }
                if (agendamento.Automatico)
                {
                    if (!agendamentoDTO.TipoServico.Equals(agendamento.TipoServico) || agendamentoDTO.PetId != agendamento.PetId)
                    {
                        throw new ArgumentException($"Você não pode alterar o tipo de serviço e nem o pet nesse agendamento automático, pois o tipo serviço grátis que você tem direito é {agendamento.TipoServico} e para o pet de ID {agendamento.PetId}, portanto tente novamente alterando apenas data/hora e observações(opcional)");
                    }
                }

                Pet pet = new Pet();
                if (agendamentoDTO.PetId != agendamento.PetId)
                {
                    try
                    {
                        pet = await BuscarInformacoesDoPet(agendamentoDTO.PetId);
                    }
                    catch (Exception)
                    {
                        throw;
                    }
                }
                else{
                    pet = await BuscarInformacoesDoPet(agendamento.PetId);
                }
                agendamento.PetId = agendamentoDTO.PetId;
                agendamento.Pet = pet;
                agendamento.TipoServico = agendamentoDTO.TipoServico;
                agendamento.DataHora = agendamentoDTO.DataHora;
                agendamento.Observacoes = agendamentoDTO.Observacoes;
                if (agendamento.Status == "Pendente")
                    agendamento.Status = "Confirmado";

                Agendamento agendamentoAtualizado = _repository.AtualizarAgendamento(agendamento);
                agendamentoAtualizado.Pet = pet;

                return agendamentoAtualizado;
            }
            else
            {
                throw new ArgumentException("O tipo de serviço solicitado não existe");
            }
        }

        public void DeletarAgendamento(int id)
        {
            if (id < 0)
            {
                throw new ArgumentException("Id informado é inválido");
            }

            Agendamento agendamento = _repository.BuscarPorId(id);
            if (agendamento == null)
            {
                throw new KeyNotFoundException($"Não há nenhum agendamento cadastrado com o id {id}");
            }

            _repository.DeletarAgendamento(agendamento);
        }

        public void DeletarAgendamentosDoPet(int petId)
        {
            if (petId < 0)
            {
                throw new ArgumentException("Id informado é inválido");
            }

            List<Agendamento> agendamentos = _repository.ListarAgendamentos();
            List<Agendamento> agendamentosDoPet = new List<Agendamento>();

            foreach (Agendamento a in agendamentos)
            {
                if (a.PetId == petId)
                {
                    agendamentosDoPet.Add(a);
                }
            }

            if (agendamentosDoPet.Count == 0)
            {
                throw new KeyNotFoundException($"Não há nenhum agendamento cadastrado para o pet de id {petId}");
            }

            foreach (Agendamento a in agendamentosDoPet)
            {
                _repository.DeletarAgendamento(a);
            }
        }
    }
}