import type { RespuestaLogin } from '../../api/generated/model/respuestaLogin';
import { type SesionGuardada, accesoVigente, sesionDe } from './session';

/** Lo que necesita el renovador, inyectado para poder probarlo sin Angular ni HTTP. */
export interface DependenciasRenovador {
  leer(): SesionGuardada | null;
  guardar(sesion: SesionGuardada): void;
  /** `POST /auth/refrescar`. */
  refrescar(tokenRefresco: string): Promise<RespuestaLogin>;
  /** La API rechazo el refresco: la sesion termino. */
  invalidar(): void;
  /** El error del refresco es un rechazo de la API (la sesion no sirve), no un corte de red. */
  esRechazo(error: unknown): boolean;
  /** Exclusion entre pestañas: una sola refresca a la vez (Web Locks). */
  candado<T>(accion: () => Promise<T>): Promise<T>;
}

export interface Renovador {
  /** Token de acceso para un pedido: si ya vencio, lo renueva antes. null: no hay sesion. */
  tokenParaPedido(): Promise<string | null>;
  /** La API rechazo `rechazado` (401): devuelve un token nuevo para reintentar, o null si la sesion termino. */
  renovar(rechazado: string): Promise<string | null>;
}

/**
 * Renovacion de la sesion con el token de refresco, que es rotativo: se canjea una sola vez. Por eso hay una sola
 * renovacion en curso por pestaña, y entre pestañas se ordenan con un candado: la que entra despues encuentra la
 * sesion ya renovada (en localStorage) y la usa, en lugar de canjear un token que ya no vale.
 */
export function crearRenovador(dep: DependenciasRenovador): Renovador {
  let enCurso: Promise<string | null> | null = null;

  async function renovarAhora(rechazado: string | null): Promise<string | null> {
    const sesion = dep.leer();
    if (!sesion) return null;
    // Otra pestaña (o un pedido anterior de esta) ya la renovo.
    if (sesion.token !== rechazado && accesoVigente(sesion)) return sesion.token;
    try {
      const nueva = sesionDe(await dep.refrescar(sesion.tokenRefresco));
      dep.guardar(nueva);
      return nueva.token;
    } catch (error) {
      if (!dep.esRechazo(error)) throw error;
      dep.invalidar();
      return null;
    }
  }

  function renovar(rechazado: string | null): Promise<string | null> {
    enCurso ??= dep.candado(() => renovarAhora(rechazado)).finally(() => (enCurso = null));
    return enCurso;
  }

  return {
    async tokenParaPedido() {
      const sesion = dep.leer();
      if (!sesion) return null;
      return accesoVigente(sesion) ? sesion.token : renovar(sesion.token);
    },
    renovar,
  };
}

/** Candado entre pestañas con Web Locks; si el navegador no lo tiene, solo se ordena dentro de la pestaña. */
export function candadoEntrePestanas<T>(accion: () => Promise<T>): Promise<T> {
  const locks = typeof navigator !== 'undefined' ? navigator.locks : undefined;
  return locks ? (locks.request('simaveh.refresco', accion) as Promise<T>) : accion();
}
