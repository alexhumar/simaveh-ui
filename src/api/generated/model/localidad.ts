/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Partido } from './partido';

export interface Localidad {
  /** @minLength 1 */
  Nombre?: string;
  /**
   * @nullable
   * @pattern ^([A-Z][0-9]{4}[A-Z]{3}|[0-9]{4,5})?$
   */
  CPA?: string | null;
  Id?: number;
  Partido?: Partido | null;
}
