import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { AgendamentoDTO } from '../../../models/agendamento-dto.model';
import { AgendamentoService } from '../../../services/agendamento.service';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatBadgeModule } from '@angular/material/badge';
import { AgendamentoDialogComponent } from '../../../pages-dialog/agendamento-dialog/agendamento-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../pages-dialog/confirm-dialog/confirm-dialog.component';
import { NotificacoesService } from '../../../services/notificacoes.service';
import { PetDTO } from '../../../models/pet-dto.model';
import { PetService } from '../../../services/pet.service';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Raca } from '../../../models/raca.model';
import { ToastrService } from 'ngx-toastr';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-listagem-agendamentos',
  imports: [
    RouterModule,
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    NgxPaginationModule,
    MatBadgeModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    MatDatepickerModule, 
    MatNativeDateModule
  ],
  templateUrl: './listagem-agendamentos.component.html',
  styleUrl: './listagem-agendamentos.component.css',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('800ms', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('500ms', style({ opacity: 0 }))
      ])
    ]),
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateY(-100%)', opacity: 0 }),
        animate('1000ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateY(-100%)', opacity: 0 }))
      ])
    ]),
    trigger('staggeredSlideIn', [
      transition('* => *', [
        query(':enter', [
          style({ transform: 'translateX(100%)', opacity: 0 }),
          stagger('100ms', [
            animate('600ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
          ])
        ], { optional: true })
      ])
    ])
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class ListagemAgendamentosComponent {
  agendamentos: AgendamentoDTO[] = [];
  filtro: string = '';
  opcaoSelecionada: string = '';
  search: string = '';
  petSelecionado: number = 0;
  pets: PetDTO[] = [];

  p: number = 1;

  menuOpen: boolean = false;

  minDate: Date = new Date(2025, 0, 1);
  maxDate: Date = new Date(2030, 11, 31);

  dataSelecionada: Date = new Date();

  constructor(private agendamentoService: AgendamentoService, private dialog: MatDialog, private notificacoesService: NotificacoesService, private petService: PetService, private toastr: ToastrService, private activatedRoute: ActivatedRoute) { }

  onPageChange(event: number): void {
    this.p = event;
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  dataSource = new MatTableDataSource<AgendamentoDTO>(this.agendamentos);
  columnsToDisplay = ['id', 'petId', 'tipoServico', 'status'];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];
  expandedElement!: AgendamentoDTO | null;

  quantidadeNotificacoes: number = 0;

  opcoesFiltro = [
    "Todos",
    "Consulta Veterinária",
    "Medicação",
    "Banho", 
    "Tosa",
    "Vacina"
  ];

  opcoes = [
    "Todos",
    "Manual",
    "Automático",
    "Pendente",
    "Confirmado"
  ];

  getNotificacoes() {
    this.notificacoesService.getNotificacoesNaoLidas().subscribe((data: any) => {
      this.quantidadeNotificacoes = data.length;
    });
  }

  ngOnInit() {
    this.petService.getPets().subscribe(pets => this.pets = pets);
    this.carregarAgendamentos();
    this.getNotificacoes();
    this.activatedRoute.queryParams.subscribe(params => {
      const petId = +params['petId']; // Ensure petId is treated as a number
      if (petId) {
        this.petSelecionado = petId;
      }
    });
  }

  refresh() {
    this.dataSource.data = this.agendamentos;
    this.filtro = '';
    this.opcaoSelecionada = '';
    this.search = '';
    this.petSelecionado = 0;
    this.getNotificacoes();
  }

  carregarAgendamentos() {
    this.agendamentoService.getAgendamentos().subscribe((data: AgendamentoDTO[]) => {
      this.agendamentos = data.map(a => new AgendamentoDTO(
        a.id, a.petId, a.tipoServico, a.observacoes, a.automatico, a.status, a.pet, a.dataHora
      ));
      this.dataSource.data = this.agendamentos;
  
      // Aplica o filtro após carregar os agendamentos
      if (this.petSelecionado && this.petSelecionado !== 0) {
        this.filtrarAgendamentos();
      }
    });
  }

  filtrarAgendamentos() {
    let filteredData = this.agendamentos;
    this.dataSelecionada = new Date();

    if (this.opcaoSelecionada && this.opcaoSelecionada !== 'Todos') {
      if (this.opcaoSelecionada === 'Manual') {
        filteredData = filteredData.filter(a => a.automatico === false);
      } else if (this.opcaoSelecionada === 'Automático') {
        filteredData = filteredData.filter(a => a.automatico === true);
      } else {
        filteredData = filteredData.filter(a => a.status === this.opcaoSelecionada);
      }
    }

    if (this.filtro && this.filtro !== 'Todos') {
      filteredData = filteredData.filter(a => a.tipoServico === this.filtro);
    }

    if (this.petSelecionado && this.petSelecionado !== 0) {
      filteredData = filteredData.filter(a => a.petId === this.petSelecionado);
    }

    this.dataSource.data = filteredData;
  }

  filtrarPorData() {
    let filteredData = this.agendamentos;
    this.filtro = '';
    this.opcaoSelecionada = '';
    this.search = '';
    this.petSelecionado = 0;

    if(this.dataSelecionada && this.dataSelecionada !== null) {
      filteredData = filteredData.filter(a => new Date(a.dataHora).toDateString() === this.dataSelecionada.toDateString());
    }

    this.dataSource.data = filteredData;
  }

  isExpanded(element: AgendamentoDTO) {
    return this.expandedElement === element;
  }

  toggle(element: AgendamentoDTO) {
    this.expandedElement = this.isExpanded(element) ? null : element;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  updateAgendamento(element: AgendamentoDTO) {
    const dialogRef = this.dialog.open(AgendamentoDialogComponent, {
      width: 'auto',
      height: 'auto',
      data: element
    });

    dialogRef.afterClosed().subscribe(result => {
      this.ngOnInit();
    });
  }

  deleteAgendamento(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: 'auto',
      height: 'auto',
      data: { message: 'Deseja excluir esse agendamento?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.agendamentoService.deleteAgendamento(id).subscribe(() => 
          {
          this.ngOnInit();
          this.toastr.success('Agendamento excluído com sucesso!');
        },
        (error) => {
          this.toastr.error(error.error);
        }
      );
      }
    });
  }
}