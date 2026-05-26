import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {

  private apiUrl = 'https://ecisportcenter-backend.onrender.com/api/Reservas'; // ✅ TODO MISMO PUERTO

  constructor(private http: HttpClient) {}

  getReservas() {
    return this.http.get<any[]>(this.apiUrl);
  }

  getReserva(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getEscenariosDisponibles(fecha: string, horaInicio: string, horaFin: string) {
    return this.http.get<any[]>(
      `${this.apiUrl}/disponibles?fecha=${fecha}&horaInicio=${horaInicio}&horaFin=${horaFin}`
    );
  }

  getReservasPorUsuario(id: number) {
    return this.http.get<any[]>(`${this.apiUrl}/usuario/${id}`);
  }

  createReserva(reserva: any) {
    return this.http.post(this.apiUrl, reserva);
  }

  updateReserva(id: number, reserva: any) {
    return this.http.put(`${this.apiUrl}/${id}`, reserva);
  }

  deleteReserva(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}