import { createRouter, createWebHistory, type RouteLocationNormalized, type RouteRecordRaw } from 'vue-router';
import { alCerrarSesion, iniciarAuth, useAuth } from '../core/auth/auth';
import { destinoSeguro, rutaLogin } from '../core/auth/destinos';
import { entityBySlug } from '../entities/registry';
import { claveDeUrl, urlDeEntidadValida } from '../features/entities/data/entidad-ruta';
import AppLayout from '../layout/AppLayout.vue';
import PaginaNoEncontrada from '../shared/ui/PaginaNoEncontrada.vue';

declare module 'vue-router' {
  interface RouteMeta {
    /** Pantalla generica de una entidad: la URL se valida antes de entrar. */
    entidad?: true;
  }
}

/** Definicion y clave de la entidad de la URL (ya validada): llegan a las pantallas como props. */
const propsDeEntidad = ({ params }: RouteLocationNormalized) => {
  const definition = entityBySlug(String(params.slug))!;
  return { definition, entityKey: params.id === undefined ? undefined : claveDeUrl(definition, String(params.id)) };
};

const entidad = (path: string, component: () => Promise<unknown>) =>
  ({ path, component, props: propsDeEntidad, meta: { entidad: true } }) as RouteRecordRaw;

const formulario = () => import('../features/entities/EntityFormPage.vue');

/**
 * Las pantallas de entidades son genericas: `/:slug` es el entity set en kebab-case (ej. `/categorias-marca`), resuelto
 * con la metadata en `src/entities/registry.ts`. Se cargan en diferido para no inflar el bundle inicial.
 * Para una pantalla propia de una entidad, registrar su ruta (`/marcas/...`): las fijas tienen prioridad sobre `:slug`.
 */
const routes: RouteRecordRaw[] = [
  { path: '/login', name: 'login', component: () => import('../features/auth/LoginPage.vue') },
  {
    path: '/',
    component: AppLayout,
    children: [
      { path: '', component: () => import('../features/inicio/InicioPage.vue') },
      { path: 'administracion/cuentas', component: () => import('../features/cuentas/CuentasPage.vue') },
      entidad(':slug', () => import('../features/entities/EntityListPage.vue')),
      entidad(':slug/nueva', formulario),
      entidad(':slug/:id', () => import('../features/entities/EntityDetailPage.vue')),
      entidad(':slug/:id/editar', formulario),
      { path: ':resto(.*)*', name: 'no-encontrada', component: PaginaNoEncontrada },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
  // Codifica tambien `/` y `?` en los valores: `?volver=%2Fmarcas%3Fq%3Dfiat`.
  stringifyQuery: (query) => {
    const search = new URLSearchParams();
    for (const [clave, valores] of Object.entries(query ?? {}))
      for (const valor of [valores].flat()) if (valor != null) search.append(clave, String(valor));
    return search.toString();
  },
  scrollBehavior: (to, from, guardada) => guardada ?? (to.path === from.path ? false : { top: 0 }),
});

router.beforeEach(async (to) => {
  await iniciarAuth();
  const { cuenta } = useAuth();

  // El login con sesion iniciada lleva directo al destino; todo lo demas exige sesion.
  if (to.name === 'login') return cuenta.value ? destinoSeguro(to.query.volver) : true;
  if (!cuenta.value) return rutaLogin(to.fullPath);

  // Un slug que no es una entidad o una clave invalida: "Pagina no encontrada", sin pedir nada a la API y sin cambiar
  // la URL.
  const segmentos = to.path.split('/').filter(Boolean).map(decodeURIComponent);
  if (to.meta.entidad && !urlDeEntidadValida(segmentos))
    return { name: 'no-encontrada', params: { resto: segmentos }, query: to.query, hash: to.hash };
  return true;
});

// Logout, token rechazado por la API o cierre en otra pestaña: vuelve al login recordando a donde se estaba.
alCerrarSesion(() => {
  const actual = router.currentRoute.value;
  if (actual.name !== 'login') void router.replace(rutaLogin(actual.fullPath));
});
