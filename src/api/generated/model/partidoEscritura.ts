/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Partido } from './partido';

/**
 * Cuerpo del alta o la edicion de Partido: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type PartidoEscritura = Partido & {
  /** Enlace a la entidad de Provincia (Provincia): su URL, por ejemplo .../<Set>(1). */
  'Provincia@odata.bind'?: string;
};
