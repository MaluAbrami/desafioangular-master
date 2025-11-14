import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Notificacao } from '../models/notificacao';

@Injectable({
  providedIn: 'root'
})
export class NotificacoesService {
  private apiUrl = 'http://localhost:5002/api/Notificacao';

  constructor(private http: HttpClient) { }

  getTodosEmails(): Observable<any> {
    return this.http.get(`${this.apiUrl}/todos`);
  }

  getNotificacoesNaoLidas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/nao-lidos`);
  }

  getNotificacoesLidas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/lidos`);
  }

  marcarComoLida(notificacao: Notificacao): Observable<any> {
    return this.http.patch(`${this.apiUrl}/marcar-como-lido`, notificacao, { responseType: 'text' });
  }

  reenviarEmail(notificacao: Notificacao): Observable<any> {
    return this.http.patch(`${this.apiUrl}/reenviar-email`, notificacao, { responseType: 'text' } );
  }

  deleteNotificacao(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
