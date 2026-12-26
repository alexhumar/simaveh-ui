/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Pais } from './pais';
import type { Partido } from './partido';

export interface Provincia {
  /** @minLength 1 */
  Nombre?: string;
  Id?: number;
  Pais?: Pais | null;
  Partidos?: Partido[];
}
