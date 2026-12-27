import type { RespuestaLogin } from '../../api/generated/model/respuestaLogin';

/**
 * Sesion guardada en localStorage: el token de acceso (corto), el de refresco (rotativo) y la cuenta.
 * La leen el interceptor HTTP (para el header Authorization), el renovador y el AuthService.
 */

const CLAVE = 'simaveh.sesion';

/** Antes de este margen del vencimiento, el token de acceso se renueva sin esperar el 401. */
const MARGEN_RENOVACION_MS = 30_000;

export interface SesionGuardada {
  token: string;
  /** ISO 8601. */
  expiraEn: string;
  tokenRefresco: string;
  /** ISO 8601. Pasado este momento, la sesion termino. */
  tokenRefrescoExpiraEn: string;
  /** Cuenta de la sesion: distingue una renovacion (misma cuenta) de otro inicio de sesion. */
  cuentaId: number;
}

export function sesionDe(respuesta: RespuestaLogin): SesionGuardada {
  return {
    token: respuesta.token,
    expiraEn: respuesta.expiraEn,
    tokenRefresco: respuesta.tokenRefresco,
    tokenRefrescoExpiraEn: respuesta.tokenRefrescoExpiraEn,
    cuentaId: respuesta.cuenta.id,
  };
}

/** El token de acceso todavia sirve (con un margen antes de su vencimiento). */
export function accesoVigente(sesion: SesionGuardada, ahora = Date.now()): boolean {
  return new Date(sesion.expiraEn).getTime() - MARGEN_RENOVACION_MS > ahora;
}

/**
 * Sesion vigente (el token de refresco no vencio; el de acceso puede haber vencido), o null si no hay o ya termino
 * (en ese caso se borra). Una sesion guardada por una version anterior, sin token de refresco, no vale.
 */
export function leerSesion(ahora = Date.now()): SesionGuardada | null {
  try {
    const sesion = JSON.parse(localStorage.getItem(CLAVE) ?? 'null') as Partial<SesionGuardada> | null;
    if (!sesion) return null;
    if (
      !sesion.token ||
      !sesion.expiraEn ||
      !sesion.tokenRefresco ||
      !sesion.tokenRefrescoExpiraEn ||
      typeof sesion.cuentaId !== 'number' ||
      new Date(sesion.tokenRefrescoExpiraEn).getTime() <= ahora
    ) {
      borrarSesion();
      return null;
    }
    return sesion as SesionGuardada;
  } catch {
    borrarSesion();
    return null;
  }
}

export function guardarSesion(sesion: SesionGuardada) {
  localStorage.setItem(CLAVE, JSON.stringify(sesion));
}

export function borrarSesion() {
  localStorage.removeItem(CLAVE);
}

let alInvalidar: (() => void) | undefined;

/** Registra quien reacciona cuando la sesion termina sin que el usuario la cierre (lo hace el AuthService). */
export function alInvalidarSesion(callback: (() => void) | undefined) {
  alInvalidar = callback;
}

/** La API rechazo la sesion (el refresco no valio): ya no sirve. */
export function invalidarSesion() {
  borrarSesion();
  alInvalidar?.();
}

/**
 * Avisa cuando otra pestaña inicia, renueva o cierra la sesion (evento `storage`, que solo llega a las demas pestañas).
 * Recibe la sesion nueva, o null si se cerro. Devuelve la funcion para dejar de escuchar.
 */
export function escucharOtrasPestanas(callback: (sesion: SesionGuardada | null) => void): () => void {
  const alCambiar = (evento: StorageEvent) => {
    if (evento.key === CLAVE || evento.key === null) callback(leerSesion());
  };
  window.addEventListener('storage', alCambiar);
  return () => window.removeEventListener('storage', alCambiar);
}
