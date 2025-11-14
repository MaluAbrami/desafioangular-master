import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CadastroPetComponent } from './pages/Pets/cadastro-pet/cadastro-pet.component';
import { ListagemPetsComponent } from './pages/Pets/listagem-pets/listagem-pets.component';
import { CadastroAgendamentoComponent } from './pages/Agendamentos/cadastro-agendamento/cadastro-agendamento.component';
import { ListagemAgendamentosComponent } from './pages/Agendamentos/listagem-agendamentos/listagem-agendamentos.component';
import { AtualizarPetComponent } from './pages/Pets/atualizar-pet/atualizar-pet.component';
import { ListagemNotificacoesComponent } from './pages/Notificacoes/listagem-notificacoes/listagem-notificacoes.component';

export const routes: Routes = [
    { path: "", component: HomeComponent, data: { title: 'Home' } },  
    { path: "cadastro-pet", component: CadastroPetComponent, data: { title: 'Cadastro de Pet' } },
    { path: "listagem-pets", component: ListagemPetsComponent, data: { title: 'Listagem de Pets' } },
    { path: "cadastro-agendamento", component: CadastroAgendamentoComponent, data: { title: 'Cadastro de Agendamento' } },
    { path: "listagem-agendamentos", component: ListagemAgendamentosComponent, data: { title: 'Listagem de Agendamentos' } },
    { path: "atualizar-pet", component: AtualizarPetComponent, data: { title: 'Atualizar Pet' } },
    { path: "listagem-notificacoes", component: ListagemNotificacoesComponent, data: { title: 'Listagem de Notificacoes' } }
];