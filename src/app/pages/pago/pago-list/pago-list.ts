import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservaService } from '../../../services/reserva.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pago-list.html'
})
export class PagoListComponent implements OnInit {

  reserva: any = null;
  buscarCodigo: string = '';
  reservas: any[] = [];

  stats = {
    total: 0,
    pagadas: 0,
    totalDinero: 0,
    favorito: ''
  };

  year: number = new Date().getFullYear();

  constructor(
    private reservaService: ReservaService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarTodo(); // 🔥 TODO desde aquí
  }

  // 🔥 INPUT SOLO NÚMEROS
  onInputCodigo(event: any) {
    let value = event.target.value.replace(/\D/g, '');
    this.buscarCodigo = value.substring(0, 3);
  }

  // 🔥 TRAE TODO (stats + reservas)
  cargarTodo() {
  this.reservaService.getReservas().subscribe((data: any[]) => {

    this.reservas = data;

    this.calcularStats(data);

    this.cdr.detectChanges(); // 🔥 AQUÍ ES DONDE VA
  });
}

  // 🔍 BUSCAR RESERVA
  buscarReserva() {

    if (!this.buscarCodigo || this.buscarCodigo.trim() === '') {
      alert('Ingresa el código');
      return;
    }

    const codigoBuscado = this.buscarCodigo.padStart(3, '0');

    this.reserva = this.reservas.find(r =>
      r.codigoReserva?.endsWith(codigoBuscado)
    );

    if (!this.reserva) {
      alert('Reserva no encontrada');
    }
  }

  // 💰 REGISTRAR PAGO
  registrarPago() {

    if (!this.reserva) return;

    this.reserva.estado = 'Pagada';

    this.reservaService.updateReserva(this.reserva.idReserva, this.reserva)
      .subscribe(() => {
        alert('Pago registrado con éxito');

        // 🔥 refresca todo automáticamente
        this.cargarTodo();
      });
  }

  // 📊 STATS
  calcularStats(data: any[]) {

    const hoy = new Date().toISOString().split('T')[0];

    const hoyReservas = data.filter(r =>
      r.fecha.startsWith(hoy)
    );

    this.stats.total = hoyReservas.length;

    this.stats.pagadas = hoyReservas
      .filter(r => r.estado === 'Pagada')
      .length;

    this.stats.totalDinero = hoyReservas
      .filter(r => r.estado === 'Pagada')
      .reduce((sum: number, r: any) => sum + (r.precio || 0), 0);

    const conteo: any = {};

    hoyReservas.forEach((r: any) => {
      conteo[r.nombreEscenario] = (conteo[r.nombreEscenario] || 0) + 1;
    });

    this.stats.favorito = Object.keys(conteo).length
      ? Object.keys(conteo).reduce((a, b) =>
          conteo[a] > conteo[b] ? a : b
        )
      : 'Ninguno';
  }

}