using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;
using NT.Domain.Models;
using NT.Repository.Repository;
using NT.Service.Interfaces;

namespace NT.Service.Services
{
    public class EmailService : IEmailService
    {
        private const string _emailSender = "maluteste0801@gmail.com";
        private const string _nameSender = "Pet Service";
        private const string _fromPassword = "iopo dmbz eixe ulbk";
        private NotificacaoRepository _notificacaoRepository;

        public EmailService(NotificacaoRepository notificacaoRepository)
        {
            _notificacaoRepository = notificacaoRepository;
        }

        public async Task EnviarEmail(Agendamento agendamento)
        {
            var fromAddress = new MailAddress(_emailSender, _nameSender);
            const string subject = "Agendamento Confirmado!";

            string bodyTemplate = agendamento.Automatico && agendamento.Status == "Pendente"
                ? @"<p>Olá {nomeTutor},</p>
           <p>O(a) {nomePet} foi cadastrado(a) no Pet Service! 🐾</p>
           <p>Para confirmar seu agendamento, acesse nossos serviços! 😊</p>
           <p>🗝️ Agendamento ID: {agendamentoId}</p>
           <p>📕 Observações: {observacoes}</p>
           <p>Atenciosamente, <br>🐾 Pet Service</p>"
                : @"<p>Olá {nomeTutor},</p>
           <p>O agendamento do(a) {nomePet} está confirmado! ✅🐾</p>
           <p>🗝️ Agendamento ID: {agendamentoId}</p>
           <p>📅⏰ Data e Horário: {dataAgendamento}</p>
           <p>🛁 Serviço: {tipoServico}</p>
           <p>📕 Observações: {observacoes}</p>
           <p>Atenciosamente, <br>🐾 Pet Service</p>";

            string emailBody = bodyTemplate.Replace("{nomeTutor}", agendamento.Pet.Tutor)
                                           .Replace("{nomePet}", agendamento.Pet.Nome)
                                           .Replace("{agendamentoId}", agendamento.Id.ToString())
                                           .Replace("{dataAgendamento}", agendamento.DataHora.ToString("dd/MM/yyyy HH:mm"))
                                           .Replace("{tipoServico}", agendamento.TipoServico)
                                           .Replace("{observacoes}", agendamento.Observacoes ?? "Nenhuma");

            var notificacao = new Notificacao(DateTime.UtcNow, emailBody, false, "Pendente", agendamento.Pet.Id, agendamento.Id);

            if (!MailAddress.TryCreate(agendamento.Pet.EmailTutor, out MailAddress toAddress))
            {
                Console.WriteLine("E-mail inválido: " + (agendamento?.Pet?.EmailTutor ?? "NULL"));
                notificacao.Status = "Email inválido";
            }
            _notificacaoRepository.AdicionarNotificacao(notificacao);

            try
            {
                using var smtp = new SmtpClient("smtp.gmail.com", 587)
                {
                    EnableSsl = true,
                    Credentials = new NetworkCredential(fromAddress.Address, _fromPassword)
                };

                using var message = new MailMessage(fromAddress, toAddress)
                {
                    Subject = subject,
                    Body = emailBody,
                    IsBodyHtml = true
                };

                Console.WriteLine("Tentando enviar o e-mail...");
                await smtp.SendMailAsync(message);

                Console.WriteLine($"E-mail enviado para {toAddress.Address}");

                notificacao.Status = "Enviado";
                Console.WriteLine("Atualizando a notificação...");
                await _notificacaoRepository.AtualizarNotificacao(notificacao);
                Console.WriteLine("Status da notificação atualizado para 'Enviado'.");
            }
            catch (Exception ex)
            {
                if(notificacao.Status != "Email inválido")
                {
                    notificacao.Status = "Falha no envio";
                    await _notificacaoRepository.AtualizarNotificacao(notificacao);
                }

                Console.WriteLine($"Falha ao enviar e-mail: {ex.Message}");
            }
        }

        public async Task ReenviarEmail(Agendamento agendamento, Notificacao notificacao)
        {
            var fromAddress = new MailAddress(_emailSender, _nameSender);
            const string subject = "Agendamento Confirmado!";

            string bodyTemplate = notificacao.Mensagem;

            if (!MailAddress.TryCreate(agendamento.Pet.EmailTutor, out MailAddress toAddress))
            {
                Console.WriteLine("E-mail inválido: " + (agendamento?.Pet?.EmailTutor ?? "NULL"));
                notificacao.Status = "Email inválido";
                await _notificacaoRepository.AtualizarNotificacao(notificacao);
            }

            try
            {
                using var smtp = new SmtpClient("smtp.gmail.com", 587)
                {
                    EnableSsl = true,
                    Credentials = new NetworkCredential(fromAddress.Address, _fromPassword)
                };

                using var message = new MailMessage(fromAddress, toAddress)
                {
                    Subject = subject,
                    Body = bodyTemplate,
                    IsBodyHtml = true
                };

                Console.WriteLine("Tentando reenviar o e-mail...");
                await smtp.SendMailAsync(message);

                Console.WriteLine($"E-mail enviado para {toAddress.Address}");

                notificacao.Status = "Enviado";
                Console.WriteLine("Atualizando a notificação...");
                await _notificacaoRepository.AtualizarNotificacao(notificacao);
                Console.WriteLine("Status da notificação atualizado para 'Enviado'.");
            }
            catch (Exception ex)
            {
                if(notificacao.Status != "Email inválido")
                {
                    notificacao.Status = "Falha no envio";
                    await _notificacaoRepository.AtualizarNotificacao(notificacao);
                }

                Console.WriteLine($"Falha ao enviar e-mail: {ex.Message}");
            }
        }
    }
}