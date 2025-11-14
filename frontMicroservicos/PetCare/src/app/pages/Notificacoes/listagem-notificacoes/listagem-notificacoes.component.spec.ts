import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListagemNotificacoesComponent } from './listagem-notificacoes.component';

describe('ListagemNotificacoesComponent', () => {
  let component: ListagemNotificacoesComponent;
  let fixture: ComponentFixture<ListagemNotificacoesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListagemNotificacoesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListagemNotificacoesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
