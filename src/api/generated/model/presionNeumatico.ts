/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';
import type { Neumatico } from './neumatico';

export interface PresionNeumatico {
  RuedasDelanteras?: number;
  RuedasTraseras?: number;
  VehiculoCargado?: boolean;
  Id?: number;
  Neumatico?: Neumatico | null;
  RecomendacionesModeloVehiculo?: ModeloVehiculo[];
}
