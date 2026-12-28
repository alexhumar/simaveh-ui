/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Provincia } from './provincia';

/**
 * Cuerpo del alta o la edicion de Provincia: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type ProvinciaEscritura = Provincia & {
  /** Enlace a la entidad de Pais (Pais): su URL, por ejemplo .../<Set>(1). */
  'Pais@odata.bind'?: string;
};
