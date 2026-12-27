/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Pieza } from './pieza';

/**
 * Cuerpo del alta o la edicion de Pieza: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type PiezaEscritura = Pieza & {
  /** Enlace a la entidad de UbicacionPieza (UbicacionPieza): su URL, por ejemplo .../<Set>(1). */
  'UbicacionPieza@odata.bind'?: string;
};
