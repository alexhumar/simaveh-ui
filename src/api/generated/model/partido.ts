/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Localidad } from './localidad';
import type { Provincia } from './provincia';

export interface Partido {
  /** @minLength 1 */
  Nombre?: string;
  Id?: number;
  Provincia?: Provincia | null;
  Localidades?: Localidad[];
}
