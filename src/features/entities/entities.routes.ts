import { MatPaginatorIntl } from '@angular/material/paginator';
import type { Routes } from '@angular/router';
import { PaginadorEs } from '../../shared/ui/paginador-es';
import { SEGMENTO_ALTA, SEGMENTO_EDICION, resolverClave, resolverDefinicion } from './data/entidad-ruta';

/**
 * Pantallas genericas de una entidad, debajo de `/:slug` (validado con `entidadValida` en `app.routes.ts`).
 * La definicion y la clave se resuelven aca y llegan a cada pantalla como inputs (`definition`, `entityKey`).
 * Para una pantalla propia de una entidad, registrar su ruta en `app.routes.ts` antes de `:slug`.
 */
const ENTITY_ROUTES: Routes = [
  {
    path: '',
    // Los textos del paginador van aca y no en la raiz: solo estas pantallas lo usan.
    providers: [{ provide: MatPaginatorIntl, useClass: PaginadorEs }],
    children: [
      {
        path: '',
        pathMatch: 'full',
        resolve: { definition: resolverDefinicion },
        loadComponent: () => import('./entity-list-page/entity-list-page').then((m) => m.EntityListPage),
      },
      {
        path: SEGMENTO_ALTA,
        resolve: { definition: resolverDefinicion },
        loadComponent: () => import('./entity-form-page/entity-form-page').then((m) => m.EntityFormPage),
      },
      {
        path: ':id',
        resolve: { definition: resolverDefinicion, entityKey: resolverClave },
        loadComponent: () => import('./entity-detail-page/entity-detail-page').then((m) => m.EntityDetailPage),
      },
      {
        path: `:id/${SEGMENTO_EDICION}`,
        resolve: { definition: resolverDefinicion, entityKey: resolverClave },
        loadComponent: () => import('./entity-form-page/entity-form-page').then((m) => m.EntityFormPage),
      },
    ],
  },
];

export default ENTITY_ROUTES;
