/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Vehiculo } from './vehiculo';

export type Automovil = Vehiculo & {
  /** @nullable */
  Patente?: string | null;
  /** @nullable */
  NumeroChasis?: string | null;
  /** @nullable */
  CodigoColorPintura?: string | null;
};
