/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { SolicitudAltaCuentaRol } from './solicitudAltaCuentaRol';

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
}
