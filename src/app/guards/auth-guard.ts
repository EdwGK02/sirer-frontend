import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);

  const data = localStorage.getItem('usuario');

  if (!data) {
    router.navigate(['/']);
    return false;
  }

  try {
    const user = JSON.parse(data);

    // 🔥 SOLO valida que esté logueado
    return !!user;

  } catch {
    localStorage.removeItem('usuario');
    router.navigate(['/']);
    return false;
  }
};