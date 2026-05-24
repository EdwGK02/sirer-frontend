import { Routes } from '@angular/router';

/* 🔐 AUTH */
import { LoginComponent } from './pages/auth/login/login';
import { RegistroComponent } from './pages/auth/registro/registro';

/* 🛡️ GUARDS */
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

/* 🏠 PRINCIPAL */
import { HomeComponent } from './pages/home/home';

/* ⚽ ESCENARIOS */
import { EscenarioListComponent } from './pages/escenario/escenario-list/escenario-list';
import { EscenarioCreateComponent } from './pages/escenario/escenario-create/escenario-create';
import { EscenarioEditComponent } from './pages/escenario/escenario-edit/escenario-edit';

/* 📅 RESERVAS */
import { ReservaListComponent } from './pages/reserva/reserva-list/reserva-list';
import { ReservaCreateComponent } from './pages/reserva/reserva-create/reserva-create';

/* 👤 PERFIL */
import { PerfilComponent } from './pages/perfil/perfil';

/* 💳 RESULTADOS */
import { ReservaExitoComponent } from './pages/reserva-exito/reserva-exito';
import { PagoExitoComponent } from './pages/pago-exito/pago-exito';

/* AGENDA */
import { AgendaComponent } from './pages/admin/agenda/agenda';

/* USUARIOS */
import { UsuarioCreateComponent } from './pages/usuarios/usuario-create/usuario-create';
import { UsuarioEditComponent } from './pages/usuarios/usuario-edit/usuario-edit';
import { UsuarioListComponent } from './pages/usuarios/usuario-list/usuario-list';

/* PAGOS */
import { PagoListComponent } from './pages/pago/pago-list/pago-list';

export const routes: Routes = [

  /* LOGIN */
  { path: '', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },

  /* HOME */
  { path: 'home', component: HomeComponent, canActivate: [authGuard] },

  /* ESCENARIOS */
  { path: 'escenarios', component: EscenarioListComponent, canActivate: [authGuard] },
  { path: 'escenarios/create', component: EscenarioCreateComponent, canActivate: [authGuard, adminGuard] },
  { path: 'escenarios/edit/:id', component: EscenarioEditComponent, canActivate: [authGuard, adminGuard] },

  /* RESERVAS */
  { path: 'reservas', component: ReservaListComponent, canActivate: [authGuard] },
  { path: 'reservas/create', component: ReservaCreateComponent, canActivate: [authGuard] },

  /* PERFIL */
  { path: 'perfil', component: PerfilComponent, canActivate: [authGuard] },

  /* RESULTADOS */
  { path: 'reserva-exito/:id', component: ReservaExitoComponent, canActivate: [authGuard] },
  { path: 'pago-exito/:id', component: PagoExitoComponent, canActivate: [authGuard] },

  /* AGENDA */
  { path: 'agenda', component: AgendaComponent, canActivate: [authGuard, adminGuard] },

  /*USUARIOS */
{ path: 'usuarios', component: UsuarioListComponent, canActivate: [authGuard, adminGuard] },
{ path: 'usuarios/create', component: UsuarioCreateComponent, canActivate: [authGuard, adminGuard] },
{ path: 'usuarios/edit/:id', component: UsuarioEditComponent, canActivate: [authGuard, adminGuard] },

/* PAGOS */
{ path: 'pagos', component: PagoListComponent, canActivate: [authGuard, adminGuard] },

  /* FALLBACK */
  { path: '**', redirectTo: '' }
];