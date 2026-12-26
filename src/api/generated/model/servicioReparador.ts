/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { EntidadReparadora } from './entidadReparadora';
import type { Mantenimiento } from './mantenimiento';
import type { Moneda } from './moneda';
import type { Vehiculo } from './vehiculo';

export interface ServicioReparador {
  /** @pattern ^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$ */
  FechaInicio?: string;
  /** @pattern ^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$ */
  FechaFin?: string;
  MontoManoObra?: number;
  /** @exclusiveMinimum 0 */
  KilometrajeVehiculo?: number;
  Id?: number;
  Mantenimientos?: Mantenimiento[];
  EntidadReparadora?: EntidadReparadora | null;
  Vehiculo?: Vehiculo | null;
  MonedaMontoManoObra?: Moneda | null;
}
