/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { TipoCambio } from './tipoCambio';

/**
 * Cuerpo del alta o la edicion de TipoCambio: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type TipoCambioEscritura = TipoCambio & {
  /** Enlace a la entidad de MonedaDestino (Moneda): su URL, por ejemplo .../<Set>(1). */
  'MonedaDestino@odata.bind'?: string;
  /** Enlace a la entidad de MonedaOrigen (Moneda): su URL, por ejemplo .../<Set>(1). */
  'MonedaOrigen@odata.bind'?: string;
};
