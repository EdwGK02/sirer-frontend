import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReservaService } from '../../../services/reserva.service';
import { EscenarioService } from '../../../services/escenario.service';
import { Reserva } from '../../../models/Reserva';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reserva-list.html'
})
export class ReservaListComponent implements OnInit {

  reservas: Reserva[] = [];
  reservasFiltradas: Reserva[] = [];
  escenarios: any[] = [];
  filtro: string = 'todas';

  constructor(
    private service: ReservaService,
    private escenarioService: EscenarioService,
    private router: Router // 🔥 FALTABA
  ) {}

  ngOnInit(): void {
    this.cargar();

    this.escenarioService.getEscenarios().subscribe(data => {
      this.escenarios = data;
    });
  }

  // 🔥 ESTE FALTABA (POR ESO EL ERROR)
  cargar() {
    const user = JSON.parse(localStorage.getItem('usuario') || '{}');

    this.service.getReservasPorUsuario(user.idUsuario).subscribe(data => {
      // ordenar últimas primero
      this.reservas = data.sort((a, b) => b.idReserva - a.idReserva);
      this.filtrar();
    });
  }

  getNombreEscenario(id: number): string {
    const esc = this.escenarios.find(e => e.idEscenario === id);
    return esc ? esc.nombre : 'N/A';
  }

  filtrar() {
    if (this.filtro === 'todas') {
      this.reservasFiltradas = this.reservas;
    }

    if (this.filtro === 'pendiente') {
      this.reservasFiltradas = this.reservas.filter(r => r.estado === 'Pendiente');
    }

    if (this.filtro === 'pagada') {
      this.reservasFiltradas = this.reservas.filter(r => r.estado === 'Pagada');
    }

    if (this.filtro === 'cancelada') {
      this.reservasFiltradas = this.reservas.filter(r => r.estado === 'Cancelada');
    }
  }

  cambiarFiltro(tipo: string) {
    this.filtro = tipo;
    this.filtrar();
  }

  eliminar(id: number) {
  if (!confirm('¿Cancelar reserva?')) return;

  this.service.updateReserva(id, {
    idReserva: id,
    estado: 'Cancelada'
  }).subscribe({
    next: () => {
      alert('Reserva cancelada correctamente');
      this.cargar();
    },
    error: () => {
      alert('Error al cancelar');
    }
  });
}

  // 🔥 VER DETALLE
  verDetalle(id: number) {
    this.router.navigate(['/reserva-exito', id]);
  }
}