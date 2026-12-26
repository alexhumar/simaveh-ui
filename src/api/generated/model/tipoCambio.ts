/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Moneda } from './moneda';

export interface TipoCambio {
  /** @exclusiveMinimum 0 */
  CoeficienteCambio?: number;
  /** @pattern ^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$ */
  Fecha?: string;
  Id?: number;
  MonedaOrigen?: Moneda | null;
  MonedaDestino?: Moneda | null;
}
