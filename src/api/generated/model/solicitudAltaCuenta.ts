/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { SolicitudAltaCuentaRol } from './solicitudAltaCuentaRol';
import type { SolicitudNuevoUsuario } from './solicitudNuevoUsuario';

export interface SolicitudAltaCuenta {
  usuario: string;
  /** @nullable */
  email?: string | null;
  password: string;
  rol: SolicitudAltaCuentaRol;
  /**
   * Id del Usuario del dominio vinculado.
   * @nullable
   */
  usuarioId?: number | null;
  nuevoUsuario?: SolicitudNuevoUsuario;
}
