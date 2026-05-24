import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../../services/usuario.service';
import { Usuario } from '../../../models/usuario';

@Component({
  selector: 'app-usuario-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuario-create.html',
  styleUrl: './usuario-create.css'
})
export class UsuarioCreateComponent {

  nuevoUsuario: Usuario = {
    idUsuario: 0,
    nombre: '',
    documento: '',
    telefono: '',
    correo: '',
    contrasena: '',
    estado: 'Activo',
    tipoUsuarioId: 0,
    rol: ''
  };

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  crearUsuario() {

    if (this.nuevoUsuario.tipoUsuarioId === 0) {
      alert("Seleccione un tipo de usuario");
      return;
    }

    this.usuarioService.createUsuario(this.nuevoUsuario).subscribe({
      next: () => {
        alert("Usuario creado correctamente");
        this.router.navigate(['/usuarios']); // 🔥 vuelve a la lista
      },
      error: (err) => {
        console.error("ERROR AL CREAR:", err);
      }
    });
  }
}