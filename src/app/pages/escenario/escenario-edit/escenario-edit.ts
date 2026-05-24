import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EscenarioService } from '../../../services/escenario.service';
import { Escenario } from '../../../models/Escenario';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-escenario-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './escenario-edit.html'
})
export class EscenarioEditComponent implements OnInit {

  escenario: Escenario = {
    idEscenario: 0,
    nombre: '',
    tipoEscenario: 0
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: EscenarioService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getEscenario(id).subscribe(data => this.escenario = data);
  }

  actualizar() {
    this.service.updateEscenario(this.escenario.idEscenario, this.escenario)
      .subscribe(() => this.router.navigate(['/escenarios']));
  }
}