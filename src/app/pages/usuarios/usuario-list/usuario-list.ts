import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { UsuarioService } from '../../../services/usuario.service';
import { Usuario } from '../../../models/usuario';

@Component({
  selector: 'app-usuario-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './usuario-list.html',
  styleUrls: ['./usuario-list.css']
})
export class UsuarioListComponent implements OnInit {

  usuarios: Usuario[] = [];

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.getUsuarios().subscribe({
      next: (data: Usuario[]) => {
        this.usuarios = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("ERROR:", err);
      }
    });
  }

  eliminarUsuario(id: number) {
    if (!confirm("¿Seguro que quieres eliminar este usuario?")) return;

    this.usuarioService.deleteUsuario(id).subscribe({
      next: () => {
        this.cargarUsuarios();
      }
    });
  }

  getTipoUsuario(tipo: number): string {
    switch (tipo) {
      case 1: return 'Administrador';
      case 2: return 'Operario';
      case 3: return 'Cliente';
      default: return 'Desconocido';
    }
  }

  // 🔥 CONTROL DE ROL
  esAdmin(): boolean {
    const user = JSON.parse(localStorage.getItem('usuario') || '{}');
    return user.tipoUsuarioId === 1;
  }
}