import { Route } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Route[] = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login),
  },

  {
    path: '',
    canActivate: [authGuard], // ← primero: debe estar logueado
    loadComponent: () => import('./layout/layout').then(m => m.Layout),
    children: [
      {
        path: 'dashboard',
        canActivate: [roleGuard(['ADMINISTRADOR'])], // ← SOLO ADMIN
        loadComponent: () =>
          import('./layout/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'entradas',
        canActivate: [roleGuard(['ADMINISTRADOR', 'ALMACENERO'])],
        loadComponent: () =>
          import('./features/entradas/entradas').then(m => m.Entradas),
      },
      {
        path: 'salidas',
        canActivate: [roleGuard(['ADMINISTRADOR', 'ALMACENERO'])],
        loadComponent: () =>
          import('./features/salidas/salidas').then(m => m.Salidas),
      },
       {
        path: 'catalogos',
        canActivate: [roleGuard(['ADMINISTRADOR'])],
        loadComponent: () =>
          import('./features/catalogos/catalogos').then(m => m.Catalogos),
      },
      {
        path: 'precios',
        canActivate: [roleGuard(['ADMINISTRADOR', 'ALMACENERO'])],
        loadComponent: () =>
          import('./features/precios/precios').then(m => m.Precios),
      },
      {
        path: 'kardex',
        canActivate: [roleGuard(['ADMINISTRADOR'])], // solo admin
        loadComponent: () =>
          import('./features/reporte/reporte').then(m => m.Reporte),
      },
      {
        path: 'usuarios',
        canActivate: [roleGuard(['ADMINISTRADOR'])], // solo admin
        loadComponent: () =>
          import('./features/usuarios/usuarios').then(m => m.Usuarios),
      },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ],
  },

  { path: '**', redirectTo: 'login' },
];
