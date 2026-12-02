/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';
import type { ServicioReparador } from './servicioReparador';
import type { Usuario } from './usuario';

export interface Vehiculo {
  Kilometraje?: number;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  AnioFabricacion?: number;
  Id?: number;
  ModeloVehiculo?: ModeloVehiculo | null;
  Usuario?: Usuario | null;
  ServiciosReparadores?: ServicioReparador[];
}
