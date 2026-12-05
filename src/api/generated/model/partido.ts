/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Localidad } from './localidad';
import type { Provincia } from './provincia';

export interface Partido {
  /** @nullable */
  Nombre?: string | null;
  Id?: number;
  Provincia?: Provincia | null;
  Localidades?: Localidad[];
}
