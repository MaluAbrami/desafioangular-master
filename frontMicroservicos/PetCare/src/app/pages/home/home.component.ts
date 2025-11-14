import { Component, HostBinding, HostListener } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { RouterModule } from '@angular/router';
import { trigger, transition, style, animate, state, query, stagger } from '@angular/animations';
import { interval } from 'rxjs';
import { NotificacoesService } from '../../services/notificacoes.service';

@Component({
  selector: 'app-home',
  imports: [RouterModule, MatBadgeModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1200ms', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('500ms', style({ opacity: 0 }))
      ])
    ]),
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateY(-100%)', opacity: 0 }),
        animate('1200ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateY(-100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class HomeComponent {
  avaliacoes = [
    {
      nome: 'João',
      comentario: 'Atendimento excelente! Meu pet amou o tratamento e eu também. Recomendo muito!',
      img: 'https://media.istockphoto.com/id/1443562748/pt/foto/cute-ginger-cat.jpg?s=612x612&w=0&k=20&c=OqlMF3bysUX6cVux5kKc1gqCGMghQpGc5ukyw1qG82s='
    },
    {
      nome: 'Maria',
      comentario: 'Minha cachorrinha foi muito bem tratada pela veterinária. Recomendo!',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAmOEZNcGl6UVmMIX_LsXFpDDChVd7lMnezw&s'
    },
    {
      nome: 'José',
      comentario: 'Serviço de banho e tosa impecável. Preço justo e profissionais atenciosos.',
      img: 'https://media.istockphoto.com/id/1482199015/pt/foto/happy-puppy-welsh-corgi-14-weeks-old-dog-winking-panting-and-sitting-isolated-on-white.jpg?s=612x612&w=0&k=20&c=XI-fFXTXEU4UbQtGwM_vWzBB4F17W4dlPtXL4wr2dmE='
    },
    { nome: 'Fernanda', comentario: 'Equipe maravilhosa! Fiquei muito satisfeita com o serviço.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRetgXwvDEBZzlYIg9CA_sHyv0Kv2COj2OaA&s' },
    { nome: 'Carlos', comentario: 'A clínica é muito bem organizada. Atendimento nota 10!', img: 'https://ufape.com.br/wp-content/uploads/2024/11/Ufape-Hospital-Veterinario-gato-de-pelo-curto-ingles-de-olhos-amarelos-deitado-em-um-chao-de-taco-GS2-MKT-Freepik.jpg' },
    { nome: 'Beatriz', comentario: 'Amei o carinho que tiveram com meu gatinho. Super recomendo!', img: 'https://p2.trrsf.com/image/fget/cf/1200/1600/middle/images.terra.com/2023/12/17/866513462-gato.jpg' },
    { nome: 'Rafael', comentario: 'Ótima estrutura e atendimento atencioso. Voltarei com certeza!', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTHODUlyxYMGJh8Bjnogy5tZ2ITuwJJqmJfA&s' },
    { nome: 'Juliana', comentario: 'Me surpreendi com o profissionalismo da equipe. Muito bom!', img: 'https://www.specialdog.com.br/assets/uploads/images/gato-senior01.png' }
  ]

  quantidadeNotificacoes : number = 0;

  currentIndex = 0;
  interval: any;

  menuOpen: boolean = false;

  constructor(private notificacoesService: NotificacoesService) { }

  @HostBinding('class.carrosel-menor') isSmall = false;
  @HostBinding('class.carrosel-maior') isLarge = false;

  displayedAvaliacoes: any[] = [];

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    if (event.target.innerWidth < 821) {
      this.isSmall = true;
      this.isLarge = false;
      this.displayedAvaliacoes = this.currentAvaliacoes();
    } else {
      this.isSmall = false;
      this.isLarge = true;
      this.displayedAvaliacoes = this.currentAvaliacoesMaior();
    }
  }

  ngOnInit() {
    this.startAutoPlay();
    this.getNotificacoes();
    this.onResize({ target: { innerWidth: window.innerWidth } });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  currentAvaliacoes() {
    return [
      this.avaliacoes[this.currentIndex % this.avaliacoes.length]
    ];
  }

  currentAvaliacoesMaior() {
    return [
      this.avaliacoes[this.currentIndex % this.avaliacoes.length],
      this.avaliacoes[(this.currentIndex + 1) % this.avaliacoes.length],
      this.avaliacoes[(this.currentIndex + 2) % this.avaliacoes.length]
    ];
  }

  getNotificacoes() {
    this.notificacoesService.getNotificacoesNaoLidas().subscribe((data: any) => {
      this.quantidadeNotificacoes = data.length;
    });
  }

  startAutoPlay() {
    this.interval = setInterval(() => {
      this.next();
    }, 4000);
  }

  prev() {
    // Atualiza o índice para o anterior
    this.currentIndex = this.currentIndex === 0 ? this.avaliacoes.length - 1 : this.currentIndex - 1;

    // Atualiza as avaliações exibidas
    this.displayedAvaliacoes = this.isSmall
      ? this.currentAvaliacoes()
      : this.currentAvaliacoesMaior();
  }

  next() {
    // Atualiza o índice para o anterior
    this.currentIndex = (this.currentIndex + 1) % this.avaliacoes.length;

    // Atualiza as avaliações exibidas
    this.displayedAvaliacoes = this.isSmall
      ? this.currentAvaliacoes()
      : this.currentAvaliacoesMaior();
  }
}
