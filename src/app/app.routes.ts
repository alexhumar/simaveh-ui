import type { Routes } from '@angular/router';
import { AppLayout } from '../components/app-layout';
import { NotFound } from '../components/not-found';
import { requiereSesion, sinSesion } from '../auth/guards';

/**
 * Las pantallas de entidades son genericas: `/:slug` es el entity set en kebab-case
 * (ej. `/categorias-marca`), resuelto con la metadata en `src/entities/registry.ts`.
 * Se cargan en diferido para no inflar el bundle inicial.
 * Todo, salvo /login, requiere sesion (guard `requiereSesion`).
 */
export const routes: Routes = [
  {
    path: 'login',
    canActivate: [sinSesion],
    loadComponent: () => import('../features/auth/login-page').then((m) => m.LoginPage),
  },
  {
    path: '',
    component: AppLayout,
    canActivate: [requiereSesion],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('../features/inicio/inicio-page').then((m) => m.InicioPage),
      },
      {
        path: 'administracion/cuentas',
        loadComponent: () => import('../features/cuentas/cuentas-page').then((m) => m.CuentasPage),
      },
      {
        path: ':slug',
        children: [
          {
            path: '',
            pathMatch: 'full',
            loadComponent: () => import('../features/entities/entity-list-page').then((m) => m.EntityListPage),
          },
          {
            path: 'nueva',
            loadComponent: () => import('../features/entities/entity-form-page').then((m) => m.EntityFormPage),
          },
          {
            path: ':id',
            loadComponent: () => import('../features/entities/entity-detail-page').then((m) => m.EntityDetailPage),
          },
          {
            path: ':id/editar',
            loadComponent: () => import('../features/entities/entity-form-page').then((m) => m.EntityFormPage),
          },
        ],
      },
      { path: '**', component: NotFound },
    ],
  },
];
