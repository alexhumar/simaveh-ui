/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Vehiculo } from './vehiculo';

export type Automovil = Vehiculo & {
  /**
   * @minLength 1
   * @pattern ^([A-Z]{3}[0-9]{3}|[A-Z]{2}[0-9]{3}[A-Z]{2}|[A-Z]{3}[0-9]{4})$
   */
  Patente?: string;
  /** @minLength 1 */
  NumeroChasis?: string;
  /** @nullable */
  CodigoColorPintura?: string | null;
};
