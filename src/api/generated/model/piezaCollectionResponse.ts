/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Pieza } from './pieza';

export interface PiezaCollectionResponse {
  value?: Pieza[];
  '@odata.count'?: number;
  /** @nullable */
  '@odata.nextLink'?: string | null;
}
