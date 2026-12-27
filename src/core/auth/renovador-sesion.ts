import { HttpBackend, HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { cerrarSesion, refrescar } from '../../api/generated/endpoints/auth/auth';
import { type Renovador, candadoEntrePestanas, crearRenovador } from './renovador';
import { guardarSesion, invalidarSesion, leerSesion } from './session';

/**
 * Renovacion y cierre de la sesion contra la API (`/auth/refrescar`, `/auth/cerrar-sesion`). Usa un HttpClient sin
 * interceptores: esos pedidos no llevan el token de acceso, y asi el interceptor no se llama a si mismo.
 */
@Injectable({ providedIn: 'root' })
export class RenovadorSesion implements Renovador {
  private readonly http = new HttpClient(inject(HttpBackend));
  private readonly renovador = crearRenovador({
    leer: () => leerSesion(),
    guardar: guardarSesion,
    refrescar: (tokenRefresco) => refrescar({ tokenRefresco }, this.http),
    invalidar: invalidarSesion,
    // 401: el token de refresco ya no vale. 400: no habia token.
    esRechazo: (error) => error instanceof HttpErrorResponse && (error.status === 401 || error.status === 400),
    candado: candadoEntrePestanas,
  });

  tokenParaPedido(): Promise<string | null> {
    return this.renovador.tokenParaPedido();
  }

  renovar(rechazado: string): Promise<string | null> {
    return this.renovador.renovar(rechazado);
  }

  /** Revoca el token de refresco en la API al cerrar sesion. No se espera: la sesion local se cierra igual. */
  revocar(tokenRefresco: string): void {
    cerrarSesion({ tokenRefresco }, this.http).catch(() => undefined);
  }
}
