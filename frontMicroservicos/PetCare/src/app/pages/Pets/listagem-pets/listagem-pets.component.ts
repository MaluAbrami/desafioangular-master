import { ChangeDetectorRef, Component, ViewEncapsulation } from '@angular/core';
import { PetService } from '../../../services/pet.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PetDTO } from '../../../models/pet-dto.model';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../pages-dialog/confirm-dialog/confirm-dialog.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatBadgeModule } from '@angular/material/badge';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { NgxPaginationModule } from 'ngx-pagination';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { PetMoreInfoDialogComponent } from '../../../pages-dialog/pet-more-info-dialog/pet-more-info-dialog.component';
import { Raca } from '../../../models/raca.model';
import { NotificacoesService } from '../../../services/notificacoes.service';
import { ToastrService } from 'ngx-toastr';
import { AgendamentoService } from '../../../services/agendamento.service';

@Component({
  selector: 'app-listagem-pets',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    MatIconModule,
    MatButtonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    NgxPaginationModule,
    MatBadgeModule
  ],
  templateUrl: './listagem-pets.component.html',
  styleUrl: './listagem-pets.component.css',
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
    trigger('cardsAppearFromCenter', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.5)' }),
        animate('1500ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ListagemPetsComponent {
  pets: PetDTO[] = [];
  allPets: PetDTO[] = [];
  search: string = '';

  raca: Raca = new Raca(0, '', '', '', '', '', '');
  pet: PetDTO = new PetDTO(0, 0, '', '', '', '', '', '', '', 0, '', '', '', this.raca);

  p: number = 1;

  quantidadeNotificacoes: number = 0;

  allRacas: Raca[] = [];
  especies: string[] = ['Todos', 'Cachorro', 'Gato'];
  racaSelecionada: string = '';
  especieSelecionada: string = '';

  racasEspecie: Raca[] = [];

  menuOpen: boolean = false;

  constructor(private petService: PetService, private cdr: ChangeDetectorRef, private dialog: MatDialog, private router: Router, private notificacoesService: NotificacoesService, private toastr: ToastrService, private agendamentoService: AgendamentoService) {}

  getNotificacoes() {
    this.notificacoesService.getNotificacoesNaoLidas().subscribe((data: any) => {
      this.quantidadeNotificacoes = data.length;
    });
  }

  ngOnInit(): void {
    this.petService.getRacas().subscribe(racas => {
      this.allRacas = racas;
      this.filtrarRacas();
    });
    this.petService.getPets().subscribe(pets => {
      this.pets = pets;
      this.allPets = pets;
    });
    this.getNotificacoes();
    this.search = '';
    this.especieSelecionada = '';
    this.racaSelecionada = '';
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  filtrar() {
    if(this.especieSelecionada === 'Todos' || this.especieSelecionada === '') {
      this.pets = this.allPets;
    } else {
      this.pets = this.allPets.filter(pet => pet.especie === this.especieSelecionada.toLowerCase());
    }

    this.filtrarRacas();
  }

  filtrarRacas() {
    if (!this.especieSelecionada || this.especieSelecionada === 'Todos') {
      this.racasEspecie = [...this.allRacas];
    } else {
      this.racasEspecie = this.allRacas.filter(raca => raca.especie === this.especieSelecionada.toLowerCase());
    }

    if(this.racaSelecionada !== '') {
      this.pets = this.pets.filter(pet => pet.raca.nome === this.racaSelecionada);
    } 
  }

  onPageChange(event: number): void {
    this.p = event;
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }

  updatePet(pet: PetDTO): void {
    this.router.navigate(['/atualizar-pet'], { queryParams: pet });
  }

  confirmDelete(petId: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: 'auto',
      height: 'auto',
      data: { message: 'Deseja excluir esse pet?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
      this.petService.deletePet(petId).subscribe(
        () => {
        this.petService.getPets().subscribe(pets => {
          this.toastr.success('Pet excluído com sucesso!');
          this.pets = pets;
          this.cdr.detectChanges();
        });
        },
        error => {
        this.toastr.error(error.error);
        }
      );
      }
    });
  }

  deletarTodosOsAgendamentosDoPet(petId: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: 'auto',
      height: 'auto',
      data: { message: 'Deseja excluir todos os agendamentos desse pet?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
      this.agendamentoService.deletarTodosAgendamentosDoPet(petId).subscribe(
        () => {
        this.toastr.success('Agendamentos excluídos com sucesso!');
        },
        error => {
        this.toastr.error(error.error);
        }
      );
      }
    });
  }

  openMoreInfo(pet: PetDTO): void {
    this.petService.getPetById(pet.id).subscribe(
      response => {
        this.pet = response;
        console.log('Pet:', this.pet);
      },
      error => {
        console.error('Error getting pet:', error);
      }
    );

    const dialogRef = this.dialog.open(PetMoreInfoDialogComponent, {
      data: pet
    });

    dialogRef.afterClosed().subscribe(result => {
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.pets = this.allPets.filter(pet =>
      pet.nome.toLowerCase().includes(filterValue) ||
      pet.tutor.toLowerCase().includes(filterValue) ||
      pet.emailTutor.toLowerCase().includes(filterValue)
    );
    this.cdr.detectChanges();
  }

  irParaListagemAgendamentos(petId: number) {
    this.router.navigate(['/listagem-agendamentos'], { queryParams: { petId } });
  }

  irParaCadastrarAgendamento(petId: number) {
    this.router.navigate(['/cadastro-agendamento'], { queryParams: { petId } });
  }
}
