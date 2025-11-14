import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Agendamento } from '../../../models/agendamento.model';
import { PetDTO } from '../../../models/pet-dto.model';
import { PetService } from '../../../services/pet.service';
import { AgendamentoService } from '../../../services/agendamento.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-cadastro-agendamento',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, FormsModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './cadastro-agendamento.component.html',
  styleUrl: './cadastro-agendamento.component.css',
  animations: [
    trigger('cardsAppearFromCenter', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.5)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class CadastroAgendamentoComponent {
  agendamento: Agendamento = new Agendamento(0, '', '', '');
  pets: PetDTO[] = [];

  horarioSelecionado: string = '';
  dataSelecionada: Date = new Date(new Date().setDate(new Date().getDate() + 1));

  minDate: Date = new Date(new Date().setDate(new Date().getDate() + 1));
  maxDate: Date = new Date(2030, 11, 31);

  horarios: string[] = [];
  
  servicos: string[] = [
    "Banho", "Tosa", "Vacina", "Consulta Veterinária", "Medicação"
  ];

  constructor(private petService: PetService, private agendamentoService: AgendamentoService, private toastr: ToastrService, private route: ActivatedRoute) {}

  
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const petId = +params['petId']; // Ensure petId is treated as a number
      if (petId) {
        this.agendamento.petId = petId;
      }
    });
    this.petService.getPets().subscribe(pets => this.pets = pets);
  }

  buscarHorariosDisponiveis(data: Date) {
    const dataFormatada = data.toISOString().slice(0, 10) + 'T' + this.horarioSelecionado + ':00';

    this.agendamentoService.verificarHorariosDisponiveis(this.dataSelecionada.toISOString().slice(0, 10)).subscribe(horarios => {
      this.horarios = horarios;
    });
  }

  onConfirm() {
    this.agendamento.dataHora = this.dataSelecionada.toISOString().slice(0, 10) + 'T' + this.horarioSelecionado + ':00';

    console.log(this.agendamento.dataHora);

    this.agendamentoService.createAgendamento(this.agendamento).subscribe({
      next: () => {
      this.toastr.success("Agendamento cadastrado com sucesso!");
      this.agendamento = new Agendamento(0, '', '', '');
      this.horarioSelecionado = '';
      this.dataSelecionada = new Date(new Date().setDate(new Date().getDate() + 1));
      },
      error: (err) => {
      this.toastr.error("Erro ao cadastrar agendamento");
      }
    });
  }

  onCancel() {
    window.history.back();
  }
}
