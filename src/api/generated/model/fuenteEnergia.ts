/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Marca } from './marca';
import type { ModeloVehiculo } from './modeloVehiculo';
import type { TipoFuenteEnergia } from './tipoFuenteEnergia';

export interface FuenteEnergia {
  /** @nullable */
  Nombre?: string | null;
  Id?: number;
  Marca?: Marca | null;
  TipoFuenteEnergia?: TipoFuenteEnergia | null;
  RecomendacionesModeloVehiculo?: ModeloVehiculo[];
}
