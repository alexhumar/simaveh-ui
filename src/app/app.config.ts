import { registerLocaleData } from '@angular/common';
import { HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import localeEsAr from '@angular/common/locales/es-AR';
import { LOCALE_ID, type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { MAT_CARD_CONFIG } from '@angular/material/card';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { RouteReuseStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { QueryClient, provideTanStackQuery } from '@tanstack/angular-query';
import { withDevtools } from '@tanstack/angular-query-devtools';
import { authInterceptor } from '../auth/auth.interceptor';
import { routes } from './app.routes';
import { RecrearAlCambiarParametros } from './reuso-rutas';

registerLocaleData(localeEsAr);

const crearQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // Un reintento, salvo ante errores del cliente (400, 401, 403, 404): no se resuelven solos.
        retry: (intentos, error) => {
          const status = error instanceof HttpErrorResponse ? error.status : 0;
          return intentos < 1 && !(status >= 400 && status < 500);
        },
        refetchOnWindowFocus: false,
      },
    },
  });

/**
 * Configuracion de la aplicacion: router (los parametros de la ruta llegan como inputs), HttpClient con el token,
 * TanStack Query, idioma y defaults de los componentes de Material (no repetirlos en cada pantalla).
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    { provide: RouteReuseStrategy, useClass: RecrearAlCambiarParametros },
    provideHttpClient(withInterceptors([authInterceptor])),
    provideTanStackQuery(
      crearQueryClient,
      withDevtools(() => ({ buttonPosition: 'bottom-left' })),
    ),
    { provide: LOCALE_ID, useValue: 'es-AR' },
    { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'outline', subscriptSizing: 'dynamic' } },
    { provide: MAT_CARD_CONFIG, useValue: { appearance: 'outlined' } },
  ],
};
