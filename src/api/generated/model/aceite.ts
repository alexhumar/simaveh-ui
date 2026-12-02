/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';
import type { TargetMantenimiento } from './targetMantenimiento';

export type Aceite = TargetMantenimiento & {
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  ViscosidadSAEBajaTemperatura?: number;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  ViscosidadSAEAltaTemperatura?: number;
  RecomendacionesModeloVehiculo?: ModeloVehiculo[];
};
