using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using NT.Domain.Models;
using NT.Service.Services;

namespace NT.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotificacaoController : ControllerBase
    {
        private readonly NotificacaoService _notificacaoService;

        public NotificacaoController(NotificacaoService notificacaoService)
        {
            _notificacaoService = notificacaoService;
        }

        [HttpPatch("reenviar-email")]
        public async Task<IActionResult> ReenviarEmail(Notificacao notificacao)
        {
            try
            {
                await _notificacaoService.ReenviarEmail(notificacao.Id);

                return Ok("Email reenviado com sucesso");
            }
            catch (Exception ex)
            {
                return BadRequest($"Erro ao tentar reenviar email: {ex.Message}");
            }
        }

        [HttpPatch("marcar-como-lido")]
        public async Task<IActionResult> MarcarComoLido(Notificacao notificacao)
        {
            try
            {
                await _notificacaoService.MarcarNotificacaoComoLida(notificacao.Id);

                return Ok("Notificação marcada como lida");
            }
            catch (Exception ex)
            {
                return BadRequest($"Erro ao tentar marcar email como lido: {ex.Message}");
            }
        }

        [HttpGet("todos")]
        public IActionResult ListarTodos()
        {
            try
            {
                List<Notificacao> notificacoes = _notificacaoService.ListarTodosEmails();

                if(notificacoes.Count == 0)
                {
                    return Ok("Não há nenhum email");
                }

                return Ok(notificacoes);
            }
            catch (Exception ex)
            {
                return BadRequest($"Erro ao tentar listar emails: {ex.Message}");
            }
        }

        [HttpGet("lidos")]
        public IActionResult ListarLidos()
        {
            try
            {
                List<Notificacao> notificacoes = _notificacaoService.ListarEmailsLidos();

                if(notificacoes.Count == 0)
                {
                    return Ok("Não há nenhum email que foi lido");
                }

                return Ok(notificacoes);
            }
            catch (Exception ex)
            {
                return BadRequest($"Erro ao tentar listar emails lidos: {ex.Message}");
            }
        }

        [HttpGet("nao-lidos")]
        public IActionResult ListarNaoLidos()
        {
            try
            {
                List<Notificacao> notificacoes = _notificacaoService.ListarEmailsNaoLidos();

                if(notificacoes.Count == 0)
                {
                    return Ok("Não há nenhuma email não lido");
                }

                return Ok(notificacoes);
            }
            catch (Exception ex)
            {
                return BadRequest($"Erro ao tentar listar emails não lidos: {ex.Message}");
            }
        }

        [HttpDelete("{id}")]
        public IActionResult DeletarNotificacao(int id)
        {
            try
            {
                _notificacaoService.DeletarNotificacao(id);

                return StatusCode(204);
            }
            catch (Exception ex)
            {
                return BadRequest($"Erro ao tentar deletar notificação: {ex.Message}");
            }
        }
    }
}