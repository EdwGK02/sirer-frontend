import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { PagoService } from '../../../services/pago.service';
import { Pago } from '../../../models/Pago';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pago-edit.html'
})
export class PagoEditComponent implements OnInit {

  pago: Pago = {
    idPago: 0,
    monto: 0,
    fechaPago: '',
    metodoPago: '',
    estado: '',
    idReserva: 0
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: PagoService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.service.getPago(+id).subscribe(data => {
        this.pago = data;
      });
    }
  }

  actualizar() {
    this.service.updatePago(this.pago.idPago, this.pago).subscribe({
      next: () => {
        alert('Pago actualizado');
        this.router.navigate(['/pagos']);
      },
      error: (err) => console.error(err)
    });
  }
}