/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';
import type { Neumatico } from './neumatico';

export interface PresionNeumatico {
  /** @exclusiveMinimum 0 */
  RuedasDelanteras?: number;
  /** @exclusiveMinimum 0 */
  RuedasTraseras?: number;
  VehiculoCargado?: boolean;
  Id?: number;
  Neumatico?: Neumatico | null;
  RecomendacionesModeloVehiculo?: ModeloVehiculo[];
}
