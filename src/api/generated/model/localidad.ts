/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Partido } from './partido';

export interface Localidad {
  /** @minLength 1 */
  Nombre?: string;
  /** @minLength 1 */
  CPA?: string;
  Id?: number;
  Partido?: Partido | null;
}
