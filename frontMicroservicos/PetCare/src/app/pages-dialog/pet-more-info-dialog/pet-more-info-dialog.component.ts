import { Component, Inject } from '@angular/core';
import { PetDTO } from '../../models/pet-dto.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Raca } from '../../models/raca.model';
import { PetService } from '../../services/pet.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { animate, state, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-pet-more-info-dialog',
  imports: [CommonModule, RouterModule],
  templateUrl: './pet-more-info-dialog.component.html',
  styleUrl: './pet-more-info-dialog.component.css',
  animations: [
    trigger('dialogAnimation', [
      state('void', style({
        opacity: 0,
        transform: 'translateY(-20px) scale(0.95)'
      })),
      transition(':enter', [
        animate('500ms ease-out', style({
          opacity: 1,
          transform: 'translateY(0) scale(1)'
        }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({
          opacity: 0,
          transform: 'translateY(-20px) scale(0.95)'
        }))
      ])
    ])
  ]
})
export class PetMoreInfoDialogComponent {
  raca : Raca = new Raca(0, '', '', '', '', '', '');
  pet : PetDTO = new PetDTO(0, 0, '', '', '', '', '', '', '', 0, '', '', '', this.raca);
  isLoading: boolean = true;

  constructor(private petService: PetService,
    public dialogRef: MatDialogRef<PetMoreInfoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: PetDTO) {
      this.pet = data;
    }

  onExit() {
    this.dialogRef.close();
  }
}
