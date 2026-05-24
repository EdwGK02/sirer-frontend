import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UsuarioService } from '../../../services/usuario.service';
import { Usuario } from '../../../models/usuario';

@Component({
  selector: 'app-usuario-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuario-edit.html',
  styleUrl: './usuario-edit.css'
})
export class UsuarioEditComponent implements OnInit {

  usuario: Usuario = {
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
    private route: ActivatedRoute,
    private router: Router,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));

  this.usuarioService.getUsuario(id).subscribe({
    next: (data: Usuario) => {
      this.usuario = data;
    },
    error: (err: any) => {
      console.error("ERROR AL CARGAR:", err);
    }
  });
}

  actualizarUsuario() {
    this.usuarioService.updateUsuario(this.usuario.idUsuario, this.usuario).subscribe({
      next: () => {
        alert("Usuario actualizado");
        this.router.navigate(['/usuarios']);
      },
      error: (err: any) => {
        console.error("ERROR AL ACTUALIZAR:", err);
      }
    });
  }
}