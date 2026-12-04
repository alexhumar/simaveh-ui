/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { SolicitudModificacionCuentaRol } from './solicitudModificacionCuentaRol';
import type { SolicitudNuevoUsuario } from './solicitudNuevoUsuario';

export interface SolicitudModificacionCuenta {
  /** @nullable */
  email?: string | null;
  rol: SolicitudModificacionCuentaRol;
  bloqueada: boolean;
  /**
   * Id del Usuario del dominio vinculado.
   * @nullable
   */
  usuarioId?: number | null;
  nuevoUsuario?: SolicitudNuevoUsuario;
}
