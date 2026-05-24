import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TipoUsuarioService } from '../../../services/tipo-usuario.service';
import { TipoUsuario } from '../../../models/Tipo-Usuario';

@Component({
  selector: 'app-tipo-usuario-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tipo-usuario-edit.html',
  styleUrls: ['./tipo-usuario-edit.css']
})
export class TipoUsuarioEditComponent implements OnInit {

  tipo: TipoUsuario = {
    idTipoUsuario: 0,
    nombre: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tipoService: TipoUsuarioService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.tipoService.getTipo(id).subscribe({
      next: (data: TipoUsuario) => {
        this.tipo = data;
      },
      error: (err) => {
        console.error("ERROR AL CARGAR:", err);
      }
    });
  }

  actualizar() {

    if (!this.tipo.nombre) {
      alert("Ingrese nombre");
      return;
    }

    this.tipoService.updateTipo(this.tipo.idTipoUsuario, this.tipo).subscribe({
      next: () => {
        alert("Tipo usuario actualizado");
        this.router.navigate(['/tipos']);
      },
      error: (err) => {
        console.error("ERROR:", err);
      }
    });
  }
}