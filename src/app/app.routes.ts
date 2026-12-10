import type { Routes } from '@angular/router';
import { AppLayout } from '../layout/app-layout/app-layout';
import { NotFound } from '../shared/ui/not-found/not-found';
import { requiereSesion, sinSesion } from '../core/auth/guards';
import { entidadValida } from '../features/entities/data/entidad-ruta';

/**
 * Las pantallas de entidades son genericas: `/:slug` es el entity set en kebab-case
 * (ej. `/categorias-marca`), resuelto con la metadata en `src/entities/registry.ts`. Un slug o una clave invalidos
 * no coinciden con `:slug` y terminan en "Pagina no encontrada".
 * Se cargan en diferido para no inflar el bundle inicial.
 * Todo, salvo /login, requiere sesion (guard `requiereSesion`).
 */
export const routes: Routes = [
  {
    path: 'login',
    canActivate: [sinSesion],
    loadComponent: () => import('../features/auth/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    path: '',
    component: AppLayout,
    canActivate: [requiereSesion],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('../features/inicio/inicio-page/inicio-page').then((m) => m.InicioPage),
      },
      {
        path: 'administracion/cuentas',
        loadComponent: () => import('../features/cuentas/cuentas-page/cuentas-page').then((m) => m.CuentasPage),
      },
      {
        // Listado, alta, detalle y edicion de cualquier entidad (features/entities/entities.routes.ts).
        path: ':slug',
        canMatch: [entidadValida],
        loadChildren: () => import('../features/entities/entities.routes'),
      },
      { path: '**', component: NotFound },
    ],
  },
];
