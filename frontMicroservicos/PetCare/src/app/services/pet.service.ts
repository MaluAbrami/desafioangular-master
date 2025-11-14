import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PetDTO } from '../models/pet-dto.model';

@Injectable({
  providedIn: 'root'
})
export class PetService {
  private apiUrl = "http://localhost:5001/api/Pet";

  constructor(private http: HttpClient) { }

  getPets(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl+"/listAll");
  }

  createPet(pet: any): Observable<any> {
    return this.http.post(this.apiUrl, pet);
  }

  getPetsByRaca(raca: string): Observable<{ pets: PetDTO[] }> {
    return this.http.get<{ pets: PetDTO[] }>(this.apiUrl+"/porRaca/"+raca);
  }

  getPetsByEspecie(especie: string): Observable<{ pets: PetDTO[] }> {
    return this.http.get<{ pets: PetDTO[] }>(this.apiUrl+"/porEspecie/"+especie);
  }

  deletePet(petId: number): Observable<any> {
    return this.http.delete(this.apiUrl+"/"+petId);
  }

  updatePet(id: number, pet: any): Observable<any> {
    console.log('Dados enviados para atualização:', pet);
    return this.http.put(this.apiUrl+"/"+id, pet);
  }

  getRacas(): Observable<any[]> {
    return this.http.get<any[]>("http://localhost:5001/api/Raca");
  }

  getPetById(petId: number): Observable<any> {
    return this.http.get<any>(this.apiUrl+"/"+petId);
  }
}
