import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AgendamentoDTO } from '../models/agendamento-dto.model';
import { Agendamento } from '../models/agendamento.model';

@Injectable({
  providedIn: 'root'
})
export class AgendamentoService {
  private apiUrl = "http://localhost:5225/api/Agendamento";
  
  constructor(private http: HttpClient) { }
  
  getAgendamentos(): Observable<AgendamentoDTO[]> {
    return this.http.get<AgendamentoDTO[]>(this.apiUrl);
  }

  updateAgendamento(id: number, agendamento: any): Observable<any> {
    console.log(agendamento);
    return this.http.put(`${this.apiUrl}/${id}`, agendamento);
  }

  deleteAgendamento(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  createAgendamento(agendamento: Agendamento): Observable<any> {
    return this.http.post(this.apiUrl, agendamento);
  }

  verificarHorariosDisponiveis(data: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/horariosDisponiveis/${data}`);
  }

  deletarTodosAgendamentosDoPet(petId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeletarAgendamentosDoPet/${petId}`);
  }
}
