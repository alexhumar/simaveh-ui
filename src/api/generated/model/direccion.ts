/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Localidad } from './localidad';

export interface Direccion {
  /** @nullable */
  Calle?: string | null;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  NumeroCalle?: number;
  Id?: number;
  Localidad?: Localidad | null;
}
