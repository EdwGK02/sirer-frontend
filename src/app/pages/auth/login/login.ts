import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../../services/usuario.service';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {

  correo: string = '';
  contrasena: string = '';
  error: string = '';

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  login() {

  this.error = '';

  this.usuarioService.getUsuarios().subscribe((usuarios: any[]) => {

    const usuario = usuarios.find(u =>
      u.correo === this.correo &&
      u.contrasena === this.contrasena
    );

    if (usuario) {

      console.log("USUARIO LOGUEADO:", usuario); // 🔥 DEBUG

      // 🔥 IMPORTANTE: guardar TODO el objeto
      localStorage.setItem('usuario', JSON.stringify(usuario));

      // 🔥 REDIRECCIÓN SEGÚN ROL
      if (usuario.tipoUsuarioId === 1 || usuario.tipoUsuarioId === 2) {
        this.router.navigate(['/agenda']); // admin / operario
      } else {
        this.router.navigate(['/home']); // cliente
      }

    } else {
      this.error = 'Correo o contraseña incorrectos';
    }

  });

}

  irRegistro() {
    this.router.navigate(['/registro']);
  }

}