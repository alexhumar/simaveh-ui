import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localeEsAr from '@angular/common/locales/es-AR';
import { LOCALE_ID, type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { MAT_CARD_CONFIG } from '@angular/material/card';
import { MAT_DIALOG_DEFAULT_OPTIONS, MatDialogConfig } from '@angular/material/dialog';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { RouteReuseStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { provideTanStackQuery } from '@tanstack/angular-query';
import { withDevtools } from '@tanstack/angular-query-devtools';
import { authInterceptor } from '../core/auth/auth.interceptor';
import { routes } from './app.routes';
import { crearQueryClient } from './query-client';
import { RecrearAlCambiarParametros } from './reuso-rutas';

registerLocaleData(localeEsAr);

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
    // Ancho de los dialogos (el formulario de cuentas pide uno mayor al abrirse).
    { provide: MAT_DIALOG_DEFAULT_OPTIONS, useValue: { ...new MatDialogConfig(), width: '440px' } },
  ],
};
