/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Vehiculo } from './vehiculo';

export type Automovil = Vehiculo & {
  /** @minLength 1 */
  Patente?: string;
  /** @minLength 1 */
  NumeroChasis?: string;
  /** @nullable */
  CodigoColorPintura?: string | null;
};
