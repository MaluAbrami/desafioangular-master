import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute } from '@angular/router';
import { PetDTO } from '../../../models/pet-dto.model';
import { Pet } from '../../../models/pet.model';
import { Raca } from '../../../models/raca.model';
import { PetService } from '../../../services/pet.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ToastrService } from 'ngx-toastr';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-atualizar-pet',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, FormsModule, MatDatepickerModule, MatNativeDateModule],
  templateUrl: './atualizar-pet.component.html',
  styleUrl: './atualizar-pet.component.css',
  animations: [
    trigger('cardsAppearFromCenter', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.5)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class AtualizarPetComponent {
  pet: Pet = new Pet('', '', '', '', '', '', 0, '', '');
  petId: number = 0;
  imagemUrl: string = '';
  minDate = new Date(2000, 0, 1);
  maxDate = new Date();

  especies: string[] = [
    'cachorro', 'gato'
  ];
  racas: Raca[] = [];

  constructor(private route: ActivatedRoute, private petService: PetService, private toastr: ToastrService) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.petId = params['id'];
      this.pet.nome = params['nome'];
      this.pet.cor = params['cor'];
      this.pet.raca = params['racaNome'];
      this.pet.especie = params['especie'];
      this.pet.peso = params['peso'];
      this.pet.dataNascimento = params['dataNascimento'];
      this.pet.tutor = params['tutor'];
      this.pet.emailTutor = params['emailTutor'];
      this.pet.descricao = params['descricao'];
      this.imagemUrl = params['imageUrl'];
    });

    this.petService.getRacas().subscribe(
      response => {
        this.racas = response;
      }
    );
  }

  onConfirm() {
    console.log(this.pet);
    this.petService.updatePet(this.petId, this.pet).subscribe(
      response => {
        this.toastr.success('Pet atualizado com sucesso!');
      },
      error => {
        this.toastr.error('Ocorreu um erro ao atualizar o pet. Por favor, tente novamente.');
      }
    );
  }

  onCancel() {
    window.history.back();
  }
}
