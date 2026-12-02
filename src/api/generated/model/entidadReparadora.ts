/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Direccion } from './direccion';
import type { Reparador } from './reparador';
import type { ServicioReparador } from './servicioReparador';
import type { TipoEntidadReparadora } from './tipoEntidadReparadora';

export interface EntidadReparadora {
  /** @nullable */
  Nombre?: string | null;
  Id?: number;
  TipoEntidadReparadora?: TipoEntidadReparadora | null;
  ServiciosReparadores?: ServicioReparador[];
  Reparadores?: Reparador[];
  Direccion?: Direccion | null;
}
