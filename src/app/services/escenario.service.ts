import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Escenario } from '../models/Escenario';

@Injectable({
  providedIn: 'root'
})
export class EscenarioService {

  private apiUrl = 'https://ecisportcenter-backend.onrender.com/api/Escenarios'; // 🔥 AJUSTA PUERTO

  constructor(private http: HttpClient) {}

  getEscenarios(): Observable<Escenario[]> {
    return this.http.get<Escenario[]>(this.apiUrl);
  }

  getEscenario(id: number): Observable<Escenario> {
    return this.http.get<Escenario>(`${this.apiUrl}/${id}`);
  }

  createEscenario(data: Escenario) {
    return this.http.post(this.apiUrl, data);
  }

  updateEscenario(id: number, data: Escenario) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteEscenario(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}