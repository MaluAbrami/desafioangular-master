import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pet } from '../../../models/pet.model';
import { PetService } from '../../../services/pet.service';
import { CommonModule } from '@angular/common';
import { Raca } from '../../../models/raca.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ToastrService } from 'ngx-toastr';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-cadastro-pet',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, FormsModule, MatDatepickerModule, MatNativeDateModule, MatProgressSpinnerModule],
  templateUrl: './cadastro-pet.component.html',
  styleUrls: ['./cadastro-pet.component.css'],
  animations: [
    trigger('cardsAppearFromCenter', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.5)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class CadastroPetComponent {
  pet: Pet = new Pet('', '', '', '', '', '', 0, '', '');
  mensagem: string = '';
  allRacas: Raca[] = [];
  racasEspecie: Raca[] = [];
  especies: string[] = [
    'cachorro', 'gato'
  ];
  minDate: Date = new Date(2000, 1, 1);
  maxDate: Date = new Date();

  isLoading: boolean = false;

  constructor(private petService: PetService, private toastr: ToastrService) { }

  ngOnInit() {
    this.buscarRacas();
  }

  cadastrarPet() {
    this.petService.createPet(this.pet).subscribe({
      next: (response) => {
        this.toastr.success('Pet cadastrado com sucesso!');
      },
      error: (err) => {
        this.toastr.error(err.error.message, "Erro");
      }
    });
  }

  voltar() {
    window.history.back();
  }

  buscarRacas() {
    this.petService.getRacas().subscribe({
      next: (response) => {
        this.allRacas = response;
      },
      error: (err) => {
        console.error('Erro ao buscar raças:', err);
      }
    });
  }

  filtrarRacas() {
    this.racasEspecie = this.allRacas.filter(raca => raca.especie === this.pet.especie);
  }
}
