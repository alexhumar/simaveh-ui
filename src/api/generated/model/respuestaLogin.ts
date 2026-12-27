/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Cuenta } from './cuenta';

export interface RespuestaLogin {
  /** Token de acceso (JWT), para Authorization: Bearer. */
  token: string;
  expiraEn: string;
  /** Token de refresco, para POST /auth/refrescar y /auth/cerrar-sesion. Se canjea una sola vez. */
  tokenRefresco: string;
  tokenRefrescoExpiraEn: string;
  cuenta: Cuenta;
}
