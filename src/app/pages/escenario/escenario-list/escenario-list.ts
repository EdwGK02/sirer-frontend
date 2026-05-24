import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EscenarioService } from '../../../services/escenario.service';
import { Router } from '@angular/router';
import { ReservaService } from '../../../services/reserva.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrls: ['./escenario-list.css'],
  templateUrl: './escenario-list.html'
})
export class EscenarioListComponent implements OnInit {

  escenarios: any[] = [];
  usuario: any;
reservas: any[] = [];

constructor(
  private service: EscenarioService,
  private reservaService: ReservaService,
  private cd: ChangeDetectorRef,
  public router: Router
) {}

ngOnInit(): void {

  const data = localStorage.getItem('usuario');
  this.usuario = data ? JSON.parse(data) : null;

 console.log(this.usuario); // 👈 AGREGAR

  this.service.getEscenarios().subscribe(data => {
    this.escenarios = data;
  });

  this.reservaService.getReservas().subscribe(data => {
    this.reservas = data;
    this.cd.detectChanges();
  });
}

  esAdmin(): boolean {
  return true;
}

  esOperario(): boolean {
    return this.usuario?.tipoUsuarioId === 2;
  }

  esCliente(): boolean {
    return this.usuario?.tipoUsuarioId === 3;
  }

  guardarEscenario(id: number) {
    localStorage.setItem('escenarioSeleccionado', id.toString());
  }

  verHorarios(id: number) {
  localStorage.setItem('escenarioSeleccionado', id.toString());
  this.router.navigate(['/reservas/create']);
  }
  getReservasCount(idEscenario: number): number {
  const hoy = new Date().toISOString().split('T')[0];

  return this.reservas.filter(r =>
    r.idEscenario === idEscenario &&
    r.fecha.startsWith(hoy) &&
    r.estado !== 'Cancelada'
  ).length;
}
}