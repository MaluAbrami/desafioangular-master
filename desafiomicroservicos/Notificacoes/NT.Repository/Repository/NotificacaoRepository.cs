using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using NT.Domain.Models;
using NT.Repository.Database;

namespace NT.Repository.Repository
{
    public class NotificacaoRepository
    {
        public readonly ApplicationDbContext _database;

        public NotificacaoRepository(ApplicationDbContext database)
        {
            _database = database;
        }

        public void AdicionarNotificacao(Notificacao Notificacao)
        {
            try
            {
                _database.Notificacoes.Add(Notificacao);
                _database.SaveChanges();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Erro ao salvar Notificacao: {ex.Message}");
            }
        }

        public List<Notificacao> ListarTodos()
        {
            return _database.Notificacoes.ToList();
        }

        public Notificacao BuscarPorId(int id)
        {
            return _database.Notificacoes.FirstOrDefault(a => a.Id == id);
        }

        public async Task<Notificacao> AtualizarNotificacao(Notificacao Notificacao)
        {
            _database.Notificacoes.Update(Notificacao);
            _database.SaveChanges();
            return Notificacao;
        }

        public void DeletarNotificacao(Notificacao Notificacao)
        {
            _database.Notificacoes.Remove(Notificacao);
            _database.SaveChanges();
        }
    }
}