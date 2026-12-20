/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';
import type { Repuesto } from './repuesto';

export interface PeriodicidadMantenimiento {
  /**
   * @exclusiveMinimum 0
   * @nullable
   */
  Kilometros?: number | null;
  /**
   * @maximum 2147483647
   * @exclusiveMinimum 0
   * @nullable
   */
  Dias?: number | null;
  /**
   * @maximum 2147483647
   * @exclusiveMinimum 0
   * @nullable
   */
  Meses?: number | null;
  /**
   * @maximum 2147483647
   * @exclusiveMinimum 0
   * @nullable
   */
  Anios?: number | null;
  EsDefault?: boolean;
  Id?: number;
  ModeloVehiculo?: ModeloVehiculo | null;
  Repuesto?: Repuesto | null;
}
