import { Component, Inject, numberAttribute } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AgendamentoDTO } from '../../models/agendamento-dto.model';
import { PetDTO } from '../../models/pet-dto.model';
import { AgendamentoService } from '../../services/agendamento.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Agendamento } from '../../models/agendamento.model';
import { PetService } from '../../services/pet.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-agendamento-dialog',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, FormsModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './agendamento-dialog.component.html',
  styleUrl: './agendamento-dialog.component.css'
})
export class AgendamentoDialogComponent {
  agendamentoId: number = 0;
  isAutomatico: boolean = false;
  agendamentoEnvio: Agendamento = new Agendamento(0, '', '', '');

  pets: PetDTO[] = [];

  horarioSelecionado: string = '';
  dataSelecionada: Date = new Date(new Date().setDate(new Date().getDate() + 1));

  minDate: Date = new Date(new Date().setDate(new Date().getDate() + 1));
  maxDate: Date = new Date(2030, 11, 31);

  horarios: string[] = [];

  servicos: string[] = [
    "Banho", "Tosa", "Vacina", "Consulta Veterinária", "Medicação"
  ];
  
  constructor(
    private toastr: ToastrService,
    private petService: PetService,
    private agendamentoService: AgendamentoService,
    public dialogRef: MatDialogRef<AgendamentoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AgendamentoDTO 
  ) {
    this.agendamentoId = data.id;
    this.agendamentoEnvio.petId = data.petId;
    this.agendamentoEnvio.tipoServico = data.tipoServico;
    this.agendamentoEnvio.dataHora = data.dataHora;
    this.agendamentoEnvio.observacoes = data.observacoes;
    this.isAutomatico = data.automatico;
  }  

  ngOnInit() {
    this.petService.getPets().subscribe(
      response => {
        this.pets = response;
      },
      error => {
        console.error('Error loading pets:', error);
    });
  }

  buscarHorariosDisponiveis(data: Date) {
    const dataFormatada = data.toISOString().slice(0, 10) + 'T' + this.horarioSelecionado + ':00';

    this.agendamentoService.verificarHorariosDisponiveis(this.dataSelecionada.toISOString().slice(0, 10)).subscribe(horarios => {
      this.horarios = horarios;
    });
  }

  onSave() {
    this.agendamentoEnvio.dataHora = this.dataSelecionada.toISOString().slice(0, 10) + 'T' + this.horarioSelecionado + ':00';

    console.log(this.agendamentoEnvio.dataHora);

    this.agendamentoService.updateAgendamento(this.agendamentoId, this.agendamentoEnvio).subscribe(
      response => {
        this.toastr.success('Agendamento atualizado com sucesso!');
        this.dialogRef.close(response);
      },
      error => {
        this.toastr.error('Ocorreu um erro ao atualizar o agendamento. Por favor, tente novamente.');
      }
    );
  }

  onCancel() {
    this.dialogRef.close();
  }
}
