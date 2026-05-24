import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { ReservaService } from '../../services/reserva.service';
import { EscenarioService } from '../../services/escenario.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reserva-exito.html'
})
export class ReservaExitoComponent implements OnInit {

  reserva: any;
  escenarios: any[] = [];
  usuario: any;

  constructor(
    private route: ActivatedRoute,
    private reservaService: ReservaService,
    private escenarioService: EscenarioService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.params['id']);

    this.usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

    // traer escenarios
    this.escenarioService.getEscenarios().subscribe(data => {
      this.escenarios = data;
    });

    // traer reserva
    this.reservaService.getReserva(id).subscribe({
      next: (data) => {
        this.reserva = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  getNombreEscenario(id: number): string {
    const esc = this.escenarios.find(e => e.idEscenario === id);
    return esc ? esc.nombre : 'N/A';
  }

  copiarCodigo() {
    navigator.clipboard.writeText(this.reserva.codigoReserva);
    alert('Código copiado');
  }
}