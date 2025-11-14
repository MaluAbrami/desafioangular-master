import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Notificacao } from '../../../models/notificacao';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NgxPaginationModule } from 'ngx-pagination';
import { NotificacoesService } from '../../../services/notificacoes.service';
import { PetDTO } from '../../../models/pet-dto.model';
import { Raca } from '../../../models/raca.model';
import { PetService } from '../../../services/pet.service';
import { MatBadgeModule } from '@angular/material/badge';
import { ConfirmDialogComponent } from '../../../pages-dialog/confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { ToastrService } from 'ngx-toastr';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';


@Component({
  selector: 'app-listagem-notificacoes',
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
    FormsModule
  ],
  templateUrl: './listagem-notificacoes.component.html',
  styleUrl: './listagem-notificacoes.component.css',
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
export class ListagemNotificacoesComponent {
  notificacoes: Notificacao[] = [];
  raca: Raca = new Raca(0, '', '', '', '', '', '');
  pet: PetDTO = new PetDTO(0, 0, '', '', '', '', '', '', '', 0, '', '', '', this.raca);
  petMap = new Map<number, PetDTO>();

  dataSource = new MatTableDataSource<Notificacao>(this.notificacoes);
  columnsToDisplay = ['id', 'petId', 'agendamentoId', 'dataHora', 'status'];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];
  expandedElement!: Notificacao | null;

  p: number = 1;

  quantidadeNotificacoes: number = 0;

  opcoesFiltros = [
    "Lidos",
    "Não lidos",
    "Todos"
  ];
  filtro = 'Todos';
  search = '';

  pets: PetDTO[] = [];
  petSelecionado: number = 0;

  menuOpen: boolean = false;

  constructor(private notificacoesService: NotificacoesService,
    private petService: PetService,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService
  ) { }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  getQuantidadeNotificacoes() {
    this.notificacoesService.getNotificacoesNaoLidas().subscribe((data: any) => {
      this.quantidadeNotificacoes = data.length;
    });
  }

  ngOnInit() {
    this.petSelecionado = 0;
    this.filtro = 'Todos';
    this.search = '';
    this.getTodosOsEmails();
    this.petService.getPets().subscribe(pets => this.pets = pets);
    this.getQuantidadeNotificacoes();
  }

  isExpanded(element: Notificacao) {
    return this.expandedElement === element;
  }

  toggle(element: Notificacao) {
    if (this.petMap.has(element.petId)) {
      this.expandedElement = this.isExpanded(element) ? null : element;
    } else {
      this.petService.getPetById(element.petId).subscribe((data: any) => {
        this.petMap.set(element.petId, data.pet);
        this.expandedElement = this.isExpanded(element) ? null : element;
      });
    }
    console.log(this.petMap);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  onPageChange(event: number): void {
    this.p = event;
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }

  getTodosOsEmails() {
    this.notificacoesService.getTodosEmails().subscribe((data: Notificacao[]) => {
      this.notificacoes = data.map(n => new Notificacao(n.id, new Date(n.dataHora), n.mensagem, n.lida, n.status, n.petId, n.agendamentoId));
      this.dataSource = new MatTableDataSource<Notificacao>(this.notificacoes);
    });
  }

  getNotificacoesNaoLidas() {
    this.notificacoesService.getNotificacoesNaoLidas().subscribe((data: Notificacao[]) => {
      this.notificacoes = data.map(n => new Notificacao(n.id, new Date(n.dataHora), n.mensagem, n.lida, n.status, n.petId, n.agendamentoId));
      this.dataSource = new MatTableDataSource<Notificacao>(this.notificacoes);
    });
  }

  getNotificacoesLidas() {
    this.notificacoesService.getNotificacoesLidas().subscribe((data: Notificacao[]) => {
      this.notificacoes = data.map(n => new Notificacao(n.id, new Date(n.dataHora), n.mensagem, n.lida, n.status, n.petId, n.agendamentoId));
      this.dataSource = new MatTableDataSource<Notificacao>(this.notificacoes);
    });
  }

  filtrarNotificacoes() {
    let observable;

    switch (this.filtro) {
      case 'Lidos':
        observable = this.notificacoesService.getNotificacoesLidas();
        break;
      case 'Não lidos':
        observable = this.notificacoesService.getNotificacoesNaoLidas();
        break;
        case 'Todos':
          observable = this.notificacoesService.getTodosEmails();
          break;
        default:
          console.error('Filtro inválido:', this.filtro);
          return;
    }

    observable.subscribe((data: Notificacao[]) => {
      this.notificacoes = data
        .map(n => new Notificacao(n.id, new Date(n.dataHora), n.mensagem, n.lida, n.status, n.petId, n.agendamentoId))
        .filter(n => this.petSelecionado === 0 || n.petId === this.petSelecionado);

      this.dataSource = new MatTableDataSource<Notificacao>(this.notificacoes);
    });
  }

  marcarComoLida(element: Notificacao) {
    element.lida = true;

    const [data, hora] = element.dataHora.split(', ');
    const [dia, mes, ano] = data.split('/');
    const [horaStr, minutoStr, segundoStr] = hora.split(':');
    const dataFormatada = `${ano}-${mes}-${dia}T${horaStr}:${minutoStr}:${segundoStr}`;
    const dataObj = new Date(dataFormatada);

    element.dataHora = dataObj.toISOString();

    this.notificacoesService.marcarComoLida(element).subscribe();
    if (this.quantidadeNotificacoes > 0) {
      this.quantidadeNotificacoes--;
    }

    element.dataHora = element.formatarData(new Date(element.dataHora));
    this.toastr.success('Notificação marcada como lida!');
  }

  reenviarEmail(element: Notificacao) {
    const [data, hora] = element.dataHora.split(', ');
    const [dia, mes, ano] = data.split('/');
    const [horaStr, minutoStr, segundoStr] = hora.split(':');
    const dataFormatada = `${ano}-${mes}-${dia}T${horaStr}:${minutoStr}:${segundoStr}`;
    const dataObj = new Date(dataFormatada);

    element.dataHora = dataObj.toISOString();
    this.notificacoesService.reenviarEmail(element).subscribe(
      (response) => {
        if (response === "Email reenviado com sucesso") {
          this.toastr.success('E-mail reenviado com sucesso!');
        } else {
          this.toastr.error('Falha ao reenviar o e-mail.');
        }
      },
      (error) => {
        this.toastr.error('Ocorreu um erro ao reenviar o e-mail.');
      }
    );

    element.dataHora = element.formatarData(new Date(element.dataHora));
  }

  deletarNotificacao(element: Notificacao) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        message: 'Tem certeza que deseja deletar essa notificação?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.notificacoesService.deleteNotificacao(element.id).subscribe(
          () => {
            this.notificacoes = this.notificacoes.filter(n => n.id !== element.id);
            this.dataSource = new MatTableDataSource<Notificacao>(this.notificacoes);
            this.toastr.success('Notificação deletada com sucesso!');
          },
          (error) => {
            this.toastr.error('Erro ao deletar a notificação: ' + error.error);
          }
        );
      }
    });
  }
}
