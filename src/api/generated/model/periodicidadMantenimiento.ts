/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';
import type { Repuesto } from './repuesto';

export interface PeriodicidadMantenimiento {
  Kilometros?: number;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  Dias?: number;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  Meses?: number;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  Anios?: number;
  EsDefault?: boolean;
  Id?: number;
  ModeloVehiculo?: ModeloVehiculo | null;
  Repuesto?: Repuesto | null;
}
