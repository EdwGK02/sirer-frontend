import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {

  const router = inject(Router);

  const data = localStorage.getItem('usuario');

  if (!data) {
    router.navigate(['/']);
    return false;
  }

  try {
    const user = JSON.parse(data);

    // 🔥 ADMIN (1) Y OPERARIO (2)
    if (user?.tipoUsuarioId === 1 || user?.tipoUsuarioId === 2) {
      return true;
    }

    router.navigate(['/home']);
    return false;

  } catch {
    localStorage.removeItem('usuario');
    router.navigate(['/']);
    return false;
  }
};