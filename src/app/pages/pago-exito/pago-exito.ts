import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { ReservaService } from '../../services/reserva.service';
import { EscenarioService } from '../../services/escenario.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pago-exito.html'
})
export class PagoExitoComponent implements OnInit {

  reserva: any;
  escenarios: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private reservaService: ReservaService,
    private escenarioService: EscenarioService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.params['id']);

    this.escenarioService.getEscenarios().subscribe(data => {
      this.escenarios = data;
    });

    this.reservaService.getReserva(id).subscribe(data => {
      this.reserva = data;
      this.cd.detectChanges();
    });
  }

  getNombreEscenario(id: number): string {
    const esc = this.escenarios.find(e => e.idEscenario === id);
    return esc ? esc.nombre : 'N/A';
  }
}