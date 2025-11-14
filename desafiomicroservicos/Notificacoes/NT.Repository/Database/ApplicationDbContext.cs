using System;
using System.Collections.Generic;
using System.Data.Common;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using NT.Domain.Models;

namespace NT.Repository.Database
{
    public class ApplicationDbContext : DbContext
    {
        public DbSet<Notificacao> Notificacoes {get;set;}

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) {}
    }
}