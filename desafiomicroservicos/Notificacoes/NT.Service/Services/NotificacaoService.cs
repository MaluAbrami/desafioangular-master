using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Threading.Tasks;
using Newtonsoft.Json;
using NT.Domain.Models;
using NT.Repository.Repository;
using NT.Service.Interfaces;

namespace NT.Service.Services
{
    public class NotificacaoService
    {
        private readonly NotificacaoRepository _notificacaoRepository;
        private readonly IEmailService _emailService;
        private readonly HttpClient _httpClient;

        public NotificacaoService(NotificacaoRepository notificacaoRepository, IEmailService emailService, HttpClient httpClient)
        {
            _notificacaoRepository = notificacaoRepository;
            _emailService = emailService;
            _httpClient = httpClient;
        }

        public List<Notificacao> ListarTodosEmails()
        {
            return _notificacaoRepository.ListarTodos();
        }

        public List<Notificacao> ListarEmailsLidos()
        {
            return _notificacaoRepository.ListarTodos().Where(a => a.Lida == true).ToList();    
        }

        public List<Notificacao> ListarEmailsNaoLidos()
        {
            return _notificacaoRepository.ListarTodos().Where(a => a.Lida == false).ToList();
        }

        public async Task<Agendamento> BuscarInformacoesDoAgendamento(int id)
        {
            HttpResponseMessage response = await _httpClient.GetAsync($"http://agendamento_api_container:5225/api/Agendamento/{id}");

            if(response.IsSuccessStatusCode)
            {
                var jsonString = response.Content.ReadAsStringAsync().Result;

                Agendamento agendamento = JsonConvert.DeserializeObject<Agendamento>(jsonString);

                return agendamento;
            }
            else
            {
                throw new Exception($"O agendamento de id {id} não existe");
            }
        }

        public async Task ReenviarEmail(int id)
        {
            Notificacao notificacao = _notificacaoRepository.BuscarPorId(id);

            if (notificacao == null)
            {
                throw new Exception("Notificação não encontrada");
            }

            if(notificacao.Status == "Enviado")
            {
                throw new Exception("Esse email já foi enviado");
            }

            Agendamento agendamento = await BuscarInformacoesDoAgendamento(notificacao.AgendamentoId);

            try
            {
                await _emailService.ReenviarEmail(agendamento, notificacao);
            }
            catch (Exception ex)
            {
                throw new Exception("Erro ao enviar email");
            }
        }

        public async Task MarcarNotificacaoComoLida(int id)
        {
            Notificacao notificacao = _notificacaoRepository.BuscarPorId(id);

            if (notificacao == null)
            {
                throw new Exception("Notificação não encontrada");
            }

            notificacao.Lida = true;

            await _notificacaoRepository.AtualizarNotificacao(notificacao);
        }

        public void DeletarNotificacao(int id)
        {
            Notificacao notificacao = _notificacaoRepository.BuscarPorId(id);

            if (notificacao == null)
            {
                throw new Exception("Notificação não encontrada");
            }

            _notificacaoRepository.DeletarNotificacao(notificacao);
        }
    }
}