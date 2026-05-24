import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservaService } from '../../../services/reserva.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agenda.html'
})
export class AgendaComponent implements OnInit {

  reservas: any[] = [];
  todasReservas: any[] = []; // 🔥 guardamos todas

  filtro: string = 'hoy';

  constructor(
  private reservaService: ReservaService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.reservaService.getReservas().subscribe((data: any[]) => {
      this.todasReservas = data;
      this.aplicarFiltro(); // 🔥 se ejecuta al cargar
    });
  }

  aplicarFiltro() {
    const hoy = new Date().toISOString().split('T')[0];

    if (this.filtro === 'hoy') {
      this.reservas = this.todasReservas.filter(r =>
        r.fecha.startsWith(hoy)
      );
    } else {
      this.reservas = this.todasReservas;
    }

    this.reservas = this.reservas.sort((a, b) =>
      a.horaInicio.localeCompare(b.horaInicio)
    );
  }

  cambiarFiltro(tipo: string) {
    this.filtro = tipo;
    this.aplicarFiltro(); // 🔥 NO vuelvas a llamar al backend
  }

  cargarReservas() {
  this.reservaService.getReservas().subscribe((data: any[]) => {

    const hoy = new Date().toISOString().split('T')[0];

    if (this.filtro === 'hoy') {
      this.reservas = data.filter((r: any) =>
        r.fecha.startsWith(hoy)
      );
    } else {
      this.reservas = data;
    }

    this.reservas = this.reservas.sort((a: any, b: any) =>
      a.horaInicio.localeCompare(b.horaInicio)
    );

    this.cdr.detectChanges(); // 🔥 ESTA LÍNEA ES LA CLAVE
  });
}

}