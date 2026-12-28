/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Direccion } from './direccion';

/**
 * Cuerpo del alta o la edicion de Direccion: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type DireccionEscritura = Direccion & {
  /** Enlace a la entidad de Localidad (Localidad): su URL, por ejemplo .../<Set>(1). */
  'Localidad@odata.bind'?: string;
};
