import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TipoUsuarioService } from '../../../services/tipo-usuario.service';
import { TipoUsuario } from '../../../models/Tipo-Usuario';

@Component({
  selector: 'app-tipo-usuario-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tipo-usuario-list.html',
  styleUrls: ['./tipo-usuario-list.css']
})
export class TipoUsuarioListComponent implements OnInit {

  tipos: TipoUsuario[] = [];

  constructor(private tipoService: TipoUsuarioService) {}

  ngOnInit(): void {
    this.cargarTipos();
  }

  cargarTipos() {
    this.tipoService.getTipos().subscribe({
      next: (data: TipoUsuario[]) => {
        this.tipos = data;
      },
      error: (err) => {
        console.error("ERROR:", err);
      }
    });
  }

  eliminar(id: number) {
    if (!confirm("¿Eliminar tipo usuario?")) return;

    this.tipoService.deleteTipo(id).subscribe({
      next: () => {
        this.cargarTipos();
      },
      error: (err) => {
        console.error("ERROR AL ELIMINAR:", err);
      }
    });
  }

  // 🔥 CONTROL DE ROL
  esAdmin(): boolean {
    const user = JSON.parse(localStorage.getItem('usuario') || '{}');
    return user.tipoUsuarioId === 1;
  }
}