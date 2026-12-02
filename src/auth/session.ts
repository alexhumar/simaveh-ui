/**
 * Token de la sesion, guardado en localStorage con su vencimiento.
 * Lo usan el interceptor de axios (para el header Authorization) y el AuthProvider.
 */

const CLAVE = 'simaveh.sesion';

export interface SesionGuardada {
  token: string;
  /** ISO 8601. */
  expiraEn: string;
}

/** Sesion vigente, o null si no hay o ya vencio (en ese caso se borra). */
export function leerSesion(): SesionGuardada | null {
  try {
    const sesion = JSON.parse(localStorage.getItem(CLAVE) ?? 'null') as SesionGuardada | null;
    if (!sesion?.token || !sesion.expiraEn) return null;
    if (new Date(sesion.expiraEn).getTime() <= Date.now()) {
      borrarSesion();
      return null;
    }
    return sesion;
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

/** Registra quien reacciona cuando la API rechaza el token (lo hace el AuthProvider). */
export function alInvalidarSesion(callback: (() => void) | undefined) {
  alInvalidar = callback;
}

/** La API respondio 401 con un token: la sesion ya no sirve. */
export function invalidarSesion() {
  borrarSesion();
  alInvalidar?.();
}

/**
 * Avisa cuando otra pestaña inicia o cierra sesion (evento `storage`, que solo llega a las demas pestañas).
 * Recibe la sesion nueva, o null si se cerro. Devuelve la funcion para dejar de escuchar.
 */
export function escucharOtrasPestanas(callback: (sesion: SesionGuardada | null) => void): () => void {
  const alCambiar = (evento: StorageEvent) => {
    if (evento.key === CLAVE || evento.key === null) callback(leerSesion());
  };
  window.addEventListener('storage', alCambiar);
  return () => window.removeEventListener('storage', alCambiar);
}
