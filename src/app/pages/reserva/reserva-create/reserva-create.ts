import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ReservaService } from '../../../services/reserva.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reserva-create.html'
})
export class ReservaCreateComponent implements OnInit {

  reserva: any = {
    fecha: '',
    horaInicio: '',
    horaFin: '',
    idEscenario: 0,
    idUsuario: 0,
    metodoPago: '',
    estado: 'Pendiente'
  };

  escenariosDisponibles: any[] = [];
  horas: any[] = [];

  constructor(
    private reservaService: ReservaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.reserva.idUsuario = user.idUsuario;
    this.generarHoras();
  }

  generarHoras() {
    for (let i = 6; i < 22; i++) {
      this.horas.push({
        inicio: `${i.toString().padStart(2, '0')}:00`,
        fin: `${(i + 1).toString().padStart(2, '0')}:00`
      });
    }
  }

  seleccionarHora(h: any) {
    this.reserva.horaInicio = h.inicio;
    this.reserva.horaFin = h.fin;
    this.cargarDisponibles();
  }

  onFechaChange() {
    this.cargarDisponibles();
  }

  cargarDisponibles() {
    if (!this.reserva.fecha || !this.reserva.horaInicio) return;

    this.reservaService.getEscenariosDisponibles(
      this.reserva.fecha,
      this.reserva.horaInicio,
      this.reserva.horaFin
    ).subscribe({
      next: (data: any[]) => {
        this.escenariosDisponibles = data;
      },
      error: () => {
        alert('Error cargando disponibilidad');
      }
    });
  }

  seleccionarEscenario(id: number) {
    this.reserva.idEscenario = id;
  }

  confirmar() {

    if (!this.reserva.metodoPago) {
      alert('Selecciona método de pago');
      return;
    }

    if (!this.reserva.idEscenario) {
      alert('Selecciona escenario');
      return;
    }

    this.reservaService.createReserva(this.reserva).subscribe({
      next: (res: any) => {
        this.router.navigate(['/reserva-exito', res.idReserva]);
      },
      error: (err: any) => {
        alert(err.error);
      }
    });
  }
}