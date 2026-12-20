/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';
import type { ServicioReparador } from './servicioReparador';
import type { Usuario } from './usuario';

export interface Vehiculo {
  /** @minimum 0 */
  Kilometraje?: number;
  /**
   * @maximum 2147483647
   * @exclusiveMinimum 1890
   */
  AnioFabricacion?: number;
  Id?: number;
  ModeloVehiculo?: ModeloVehiculo | null;
  Usuario?: Usuario | null;
  ServiciosReparadores?: ServicioReparador[];
}
