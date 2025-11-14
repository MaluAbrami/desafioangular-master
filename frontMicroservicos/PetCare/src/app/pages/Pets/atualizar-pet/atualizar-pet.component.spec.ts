import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtualizarPetComponent } from './atualizar-pet.component';

describe('AtualizarPetComponent', () => {
  let component: AtualizarPetComponent;
  let fixture: ComponentFixture<AtualizarPetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtualizarPetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtualizarPetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
