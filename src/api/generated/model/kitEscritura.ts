/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Kit } from './kit';

/**
 * Cuerpo del alta o la edicion de Kit: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type KitEscritura = Kit & {
  /** Enlace a la entidad de Marca (Marca): su URL, por ejemplo .../<Set>(1). */
  'Marca@odata.bind'?: string;
};
