import { HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { invalidarSesion, leerSesion } from './session';

/**
 * Token de la sesion en cada pedido, y cierre de la sesion ante un 401 con token (sesion vencida o invalida; el
 * login responde 401 sin token y lo maneja su pantalla).
 *
 * Se cierra la sesion si el token rechazado es el vigente, o si ya no queda ninguno (vencio). Un pedido que salio con
 * un token ya reemplazado (ej. justo antes de cambiar la contrasena, que emite uno nuevo) no cierra la sesion nueva.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const sesion = leerSesion();
  const enviado = sesion ? `Bearer ${sesion.token}` : undefined;
  const pedido = enviado ? req.clone({ setHeaders: { Authorization: enviado } }) : req;
  return next(pedido).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && error.status === 401 && enviado) {
        const vigente = leerSesion();
        if (!vigente || enviado === `Bearer ${vigente.token}`) invalidarSesion();
      }
      return throwError(() => error);
    }),
  );
};
