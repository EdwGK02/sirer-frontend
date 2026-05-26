import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pago } from '../models/Pago';

@Injectable({
  providedIn: 'root'
})
export class PagoService {

  private apiUrl = 'https://ecisportcenter-backend.onrender.com/api/Pagos';

  constructor(private http: HttpClient) {}

  getPagos(): Observable<Pago[]> {
    return this.http.get<Pago[]>(this.apiUrl);
  }

  getPago(id: number): Observable<Pago> {
    return this.http.get<Pago>(`${this.apiUrl}/${id}`);
  }

  createPago(pago: Pago): Observable<any> {
    return this.http.post(this.apiUrl, pago);
  }

  updatePago(id: number, pago: Pago): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, pago);
  }

  deletePago(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}