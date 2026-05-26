import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TipoUsuario } from '../models/Tipo-Usuario';

@Injectable({
  providedIn: 'root'
})
export class TipoUsuarioService {

  private apiUrl = 'https://ecisportcenter-backend.onrender.com/api/TipoUsuarios';

  constructor(private http: HttpClient) {}

  getTipos(): Observable<TipoUsuario[]> {
    return this.http.get<TipoUsuario[]>(this.apiUrl);
  }

  getTipo(id: number): Observable<TipoUsuario> {
    return this.http.get<TipoUsuario>(`${this.apiUrl}/${id}`);
  }

  createTipo(tipo: TipoUsuario) {
    return this.http.post(this.apiUrl, tipo);
  }

  updateTipo(id: number, tipo: TipoUsuario) {
    return this.http.put(`${this.apiUrl}/${id}`, tipo);
  }

  deleteTipo(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}