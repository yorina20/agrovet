import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

export const roleGuard = (allowed: string[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const userRole = auth.getUserRole().toUpperCase(); // ya está normalizado por AuthService
    const allowedUpper = allowed.map(r => r.toUpperCase());

    if (userRole && allowedUpper.some(a => userRole.includes(a))) {
      return true;
    }

    // redirige a una ruta segura para usuarios sin permiso
    router.navigate(['/entradas']);
    return false;
  };
};
