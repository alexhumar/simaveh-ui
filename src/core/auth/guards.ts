import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService, rutaLogin } from './auth.service';

/** Exige sesion: si no hay, redirige al login recordando a donde se queria ir. */
export const requiereSesion: CanActivateFn = async (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  await auth.esperarValidacion();
  return auth.cuenta() ? true : router.parseUrl(rutaLogin(state.url));
};

/** Solo se aceptan destinos internos (evita redirecciones a otros sitios). */
export const destinoSeguro = (volver: string | null) =>
  volver?.startsWith('/') && !volver.startsWith('//') ? volver : '/';

/** El login con sesion iniciada lleva directo al destino (`?volver=`) o al inicio. */
export const sinSesion: CanActivateFn = async (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  await auth.esperarValidacion();
  return auth.cuenta() ? router.parseUrl(destinoSeguro(route.queryParamMap.get('volver'))) : true;
};
