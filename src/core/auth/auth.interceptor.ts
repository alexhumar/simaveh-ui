import { HttpErrorResponse, type HttpInterceptorFn, type HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, from, switchMap, throwError } from 'rxjs';
import { RenovadorSesion } from './renovador-sesion';

/**
 * Token de acceso en cada pedido. Si ya vencio, se renueva antes con el token de refresco; si la API lo rechaza (401),
 * se renueva una vez y se reintenta el pedido. Si la renovacion falla, la sesion termina (`invalidarSesion`) y el
 * error llega a quien hizo el pedido. El login responde 401 sin token y lo maneja su pantalla.
 *
 * Un pedido que salio con un token ya reemplazado (por otra pestaña o por un cambio de contrasena) se reintenta con el
 * vigente, sin renovar de nuevo.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const renovador = inject(RenovadorSesion);
  return from(renovador.tokenParaPedido()).pipe(
    switchMap((token) =>
      next(conToken(req, token)).pipe(
        catchError((error: unknown) => {
          if (!token || !(error instanceof HttpErrorResponse) || error.status !== 401) return throwError(() => error);
          return from(renovador.renovar(token)).pipe(
            switchMap((nuevo) => (nuevo ? next(conToken(req, nuevo)) : throwError(() => error))),
          );
        }),
      ),
    ),
  );
};

function conToken<T>(req: HttpRequest<T>, token: string | null): HttpRequest<T> {
  return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
}
