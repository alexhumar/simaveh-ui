/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Kit } from './kit';
import type { ModeloVehiculo } from './modeloVehiculo';
import type { PeriodicidadMantenimiento } from './periodicidadMantenimiento';
import type { Recambio } from './recambio';
import type { TargetMantenimiento } from './targetMantenimiento';

export type Repuesto = Recambio & {
  /** @nullable */
  CodigoIdentificador?: string | null;
  TargetMantenimiento?: TargetMantenimiento | null;
  PeriodicidadesMantenimiento?: PeriodicidadMantenimiento[];
  Kits?: Kit[];
  RecomendacionesModeloVehiculo?: ModeloVehiculo[];
};
