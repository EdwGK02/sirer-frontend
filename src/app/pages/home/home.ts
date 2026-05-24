import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

import { ReservaService } from '../../services/reserva.service';
import { EscenarioService } from '../../services/escenario.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html'
})
export class HomeComponent implements OnInit {

  usuario: any;
  escenarios: any[] = [];

  proximaReserva: any = null;
  ultimasReservas: any[] = [];

  constructor(
    private reservaService: ReservaService,
    private escenarioService: EscenarioService,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.cargarEscenarios();
    this.cargarReservas();
  }

  cargarEscenarios() {
    this.escenarioService.getEscenarios().subscribe(data => {
      this.escenarios = data;
      this.cd.detectChanges();
    });
  }

  cargarReservas() {
    this.reservaService.getReservasPorUsuario(this.usuario.idUsuario).subscribe(data => {

      const pendientes = data
        .filter(r => r.estado === 'Pendiente')
        .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime());

      this.proximaReserva = pendientes[0] || null;

      this.ultimasReservas = data
        .sort((a, b) => b.idReserva - a.idReserva)
        .slice(0, 2);

      this.cd.detectChanges();
    });
  }

  reservar(id: number) {
    localStorage.setItem('escenarioSeleccionado', id.toString());
    this.router.navigate(['/reservas/create']);
  }

  pagar(id: number) {
  this.router.navigate(['/pago-exito', id]);
}

  getNombreEscenario(id: number): string {
  const esc = this.escenarios.find(e => e.idEscenario === id);
  return esc ? esc.nombre : 'N/A';
}

  cancelar(reserva: any) {
    if (!confirm('¿Cancelar reserva?')) return;

    reserva.estado = 'Cancelada';

    this.reservaService.updateReserva(reserva.idReserva, reserva).subscribe(() => {
      this.cargarReservas();
    });
  }
}