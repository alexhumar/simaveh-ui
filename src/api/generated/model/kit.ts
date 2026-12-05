/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Recambio } from './recambio';
import type { Repuesto } from './repuesto';

export type Kit = Recambio & {
  /** @nullable */
  Nombre?: string | null;
  /** @nullable */
  Descripcion?: string | null;
  Repuestos?: Repuesto[];
};
