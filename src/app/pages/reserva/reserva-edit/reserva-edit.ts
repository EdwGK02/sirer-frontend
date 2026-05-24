import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ReservaService } from '../../../services/reserva.service';
import { UsuarioService } from '../../../services/usuario.service';
import { EscenarioService } from '../../../services/escenario.service';

import { Reserva } from '../../../models/Reserva';
import { Usuario } from '../../../models/usuario';
import { Escenario } from '../../../models/Escenario';

@Component({
  selector: 'app-reserva-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reserva-edit.html'
})
export class ReservaEditComponent implements OnInit {

  reserva: Reserva = {
    idReserva: 0,
    fecha: '',
    idUsuario: 0,
    idEscenario: 0,
    horaInicio: '',
    horaFin: '',
    estado: 'Pendiente'
  };

  usuarios: Usuario[] = [];
  escenarios: Escenario[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: ReservaService,
    private usuarioService: UsuarioService,
    private escenarioService: EscenarioService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getReserva(id).subscribe({
      next: (data) => this.reserva = data,
      error: (err) => console.error(err)
    });

    this.usuarioService.getUsuarios().subscribe(data => this.usuarios = data);
    this.escenarioService.getEscenarios().subscribe(data => this.escenarios = data);
  }

  actualizar() {

    if (!this.reserva.fecha ||
        !this.reserva.horaInicio ||
        !this.reserva.horaFin) {

      alert('Completa todos los campos');
      return;
    }

    this.service.updateReserva(this.reserva.idReserva, this.reserva)
      .subscribe({
        next: () => {
          alert('Reserva actualizada 🔥');
          this.router.navigate(['/reservas']);
        },
        error: (err) => {
          console.error(err);
          alert('Error al actualizar');
        }
      });
  }
}