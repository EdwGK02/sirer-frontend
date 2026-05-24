import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EscenarioService } from '../../../services/escenario.service';
import { Escenario } from '../../../models/Escenario';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './escenario-create.html'
})
export class EscenarioCreateComponent {

  nuevo: Escenario = {
    idEscenario: 0,
    nombre: '',
    tipoEscenario: 0
  };

  constructor(private service: EscenarioService, private router: Router) {}

  crear() {
    this.service.createEscenario(this.nuevo).subscribe(() => {
      this.router.navigate(['/escenarios']);
    });
  }
}