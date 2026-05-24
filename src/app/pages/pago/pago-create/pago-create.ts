import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { PagoService } from '../../../services/pago.service';
import { ReservaService } from '../../../services/reserva.service';
import { Pago } from '../../../models/Pago';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pago-create.html'
})
export class PagoCreateComponent implements OnInit {

  pago: Pago = {
    idPago: 0,
    monto: 0,
    fechaPago: '',
    metodoPago: '',
    estado: 'Pendiente',
    idReserva: 0
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pagoService: PagoService,
    private reservaService: ReservaService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('reservaId');
    if (id) this.pago.idReserva = +id;

    this.pago.fechaPago = new Date().toISOString();
  }

 crearPago() {

  if (!this.pago.metodoPago) {
    alert('Selecciona método de pago');
    return;
  }

  this.pago.estado = 'Pagado';

  this.pagoService.createPago(this.pago).subscribe({
    next: () => {

      this.reservaService.getReserva(this.pago.idReserva).subscribe(reserva => {

        reserva.estado = 'Pagada';

        this.reservaService.updateReserva(reserva.idReserva, reserva).subscribe(() => {

          // 🔥 REDIRIGE A PANTALLA
          this.router.navigate(['/pago-exito', this.pago.idReserva]);

        });

      });

    }
  });
}
}