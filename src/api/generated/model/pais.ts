/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Provincia } from './provincia';

export interface Pais {
  /** @minLength 1 */
  Nombre?: string;
  Id?: number;
  Provincias?: Provincia[];
}
