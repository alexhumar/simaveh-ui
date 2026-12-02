/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { CuentaRolesItem } from './cuentaRolesItem';

export interface Cuenta {
  id: number;
  usuario: string;
  /** @nullable */
  email?: string | null;
  roles: CuentaRolesItem[];
  /**
   * Id del Usuario del dominio vinculado.
   * @nullable
   */
  usuarioId?: number | null;
  bloqueada: boolean;
  /** La contrasena fue asignada por otra persona y conviene cambiarla. */
  debeCambiarPassword: boolean;
}
