/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Localidad } from './localidad';

/**
 * Cuerpo del alta o la edicion de Localidad: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type LocalidadEscritura = Localidad & {
  /** Enlace a la entidad de Partido (Partido): su URL, por ejemplo .../<Set>(1). */
  'Partido@odata.bind'?: string;
};
