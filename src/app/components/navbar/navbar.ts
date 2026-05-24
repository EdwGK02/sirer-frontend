import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html'
})
export class NavbarComponent {

  constructor(private router: Router) {}

  get usuario() {
    const data = localStorage.getItem('usuario');
    return data ? JSON.parse(data) : null;
  }

  logout() {
    localStorage.removeItem('usuario');
    this.router.navigate(['/']);
  }

  esAdmin(): boolean {
    return this.usuario?.tipoUsuarioId === 1;
  }

  esOperario(): boolean {
  return this.usuario?.tipoUsuarioId === 2;
}

  esCliente(): boolean {
    return this.usuario?.tipoUsuarioId === 3;
  }
}