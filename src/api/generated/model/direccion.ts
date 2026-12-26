/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Localidad } from './localidad';

export interface Direccion {
  /** @minLength 1 */
  Calle?: string;
  /**
   * @maximum 2147483647
   * @exclusiveMinimum 0
   */
  NumeroCalle?: number;
  Id?: number;
  Localidad?: Localidad | null;
}
