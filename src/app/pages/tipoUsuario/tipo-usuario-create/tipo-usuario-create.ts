import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipoUsuarioService } from '../../../services/tipo-usuario.service';
import { TipoUsuario } from '../../../models/Tipo-Usuario';

@Component({
  selector: 'app-tipo-usuario-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tipo-usuario-create.html',
  styleUrls: ['./tipo-usuario-create.css']
})
export class TipoUsuarioCreateComponent {

  nuevo: TipoUsuario = {
    idTipoUsuario: 0,
    nombre: ''
  };

  constructor(
    private tipoService: TipoUsuarioService,
    private router: Router
  ) {}

  crear() {

    if (!this.nuevo.nombre) {
      alert("Ingrese nombre");
      return;
    }

    this.tipoService.createTipo(this.nuevo).subscribe({
      next: () => {
        alert("Tipo usuario creado");
        this.router.navigate(['/tipos']);
      },
      error: (err) => {
        console.error("ERROR:", err);
      }
    });
  }
}