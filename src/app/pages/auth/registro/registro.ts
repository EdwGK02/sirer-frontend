import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../../services/usuario.service';
import { CommonModule } from '@angular/common';
import { Usuario } from '../../../models/usuario';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro.html'
})
export class RegistroComponent {

  nuevo: Usuario = {
    idUsuario: 0,
    nombre: '',
    documento: '',
    telefono: '',
    correo: '',
    contrasena: '',
    estado: 'Activo',
    tipoUsuarioId: 3, // cliente
    rol: ''
  };

  constructor(
    private service: UsuarioService,
    private router: Router
  ) {}

  registrar() {

    this.service.createUsuario(this.nuevo).subscribe({
      next: () => {
        alert('Usuario registrado correctamente');
        this.router.navigate(['/']);
      },
      error: () => {
        alert('Error al registrar');
      }
    });

  }

}