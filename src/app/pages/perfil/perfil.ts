import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ReservaService } from '../../services/reserva.service';
import { UsuarioService } from '../../services/usuario.service';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css']
})
export class PerfilComponent implements OnInit {

  formPassword!: FormGroup;
  formDatos!: FormGroup;

  usuario: any = {};
  reservas: any[] = [];
  verActual = false;
  verNueva = false;
  verConfirmar = false;

  actividad = {
    totalReservas: 0,
    reservasPagadas: 0,
    totalGastado: 0,
    deporteFavorito: ''
  };

  constructor(
  private fb: FormBuilder,
  private reservaService: ReservaService,
  private usuarioService: UsuarioService, 
  private cd: ChangeDetectorRef // 👈 NUEVO
) {}

  ngOnInit(): void {

    this.usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

    this.formDatos = this.fb.group({
      telefono: [this.usuario.telefono || '', Validators.required],
      correo: [this.usuario.correo || '', [Validators.required, Validators.email]]
    });

    this.formPassword = this.fb.group({
      passwordActual: ['', Validators.required],
      nuevaPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmarPassword: ['', Validators.required]
    }, {
      validators: this.passwordsMatchValidator
    });

    // 🔥 RESERVAS REALES
    this.reservaService.getReservasPorUsuario(this.usuario.idUsuario)
      .subscribe((data: any[]) => {
        this.reservas = data;
        this.calcularActividad();
        this.cd.detectChanges(); // 👈 🔥 ESTO SOLUCIONA TODO
      });
  }

  calcularActividad() {

    this.actividad.totalReservas = this.reservas.length;

    this.actividad.reservasPagadas = this.reservas
    .filter(r => r.estado.toLowerCase() === 'pagada')
    .length;

    this.actividad.totalGastado = this.reservas
      .filter(r => r.estado.toLowerCase() === 'pagada')
      .reduce((sum, r) => sum + (r.precio || 0), 0);

      const conteo: any = {};

    this.reservas.forEach(r => {
      const key = r.nombreEscenario || 'Otro';
      conteo[key] = (conteo[key] || 0) + 1;
    });

    this.actividad.deporteFavorito = Object.keys(conteo).length
      ? Object.keys(conteo).reduce((a, b) => conteo[a] > conteo[b] ? a : b)
      : 'Ninguno';
  }

  passwordsMatchValidator(form: FormGroup) {
    const pass = form.get('nuevaPassword')?.value;
    const confirm = form.get('confirmarPassword')?.value;
    return pass === confirm ? null : { notMatch: true };
  }

  actualizarDatos() {
  if (this.formDatos.invalid) return;

  const datos = this.formDatos.value;

  const payload = {
    ...this.usuario,
    telefono: datos.telefono,
    correo: datos.correo
  };

  this.usuarioService.updateUsuario(this.usuario.idUsuario, payload)
    .subscribe({
      next: () => {
        this.usuario.telefono = datos.telefono;
        this.usuario.correo = datos.correo;

        localStorage.setItem('usuario', JSON.stringify(this.usuario));

        alert('Datos actualizados correctamente');
      },
      error: () => alert('Error actualizando datos')
    });
  }

  actualizarPassword() {
   if (this.formPassword.invalid) return;

   const data = {
    passwordActual: this.formPassword.value.passwordActual,
    nuevaPassword: this.formPassword.value.nuevaPassword
   };

   // 🔥 LLAMADA AL BACKEND (AJUSTA SI YA LA TIENES)
   this.usuarioService.cambiarPassword(this.usuario.idUsuario, data)
    .subscribe({
      next: () => {
  alert('Actualización realizada con éxito');

  this.formPassword.reset();

  // 🔥 limpia validaciones visuales
  this.formPassword.markAsPristine();
  this.formPassword.markAsUntouched();
      },
      error: (err) => {
        alert(err.error?.message || err.error || 'Error al cambiar contraseña');
      }
    });
  }
}