import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetMoreInfoDialogComponent } from './pet-more-info-dialog.component';

describe('PetMoreInfoDialogComponent', () => {
  let component: PetMoreInfoDialogComponent;
  let fixture: ComponentFixture<PetMoreInfoDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetMoreInfoDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PetMoreInfoDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
