/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';
import type { Repuesto } from './repuesto';

export interface PeriodicidadMantenimiento {
  /** @nullable */
  Kilometros?: number | null;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   * @nullable
   */
  Dias?: number | null;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   * @nullable
   */
  Meses?: number | null;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   * @nullable
   */
  Anios?: number | null;
  EsDefault?: boolean;
  Id?: number;
  ModeloVehiculo?: ModeloVehiculo | null;
  Repuesto?: Repuesto | null;
}
