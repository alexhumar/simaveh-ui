/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { EntidadReparadora } from './entidadReparadora';

/**
 * Cuerpo del alta o la edicion de EntidadReparadora: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type EntidadReparadoraEscritura = EntidadReparadora & {
  /** Enlace a la entidad de Direccion (Direccion): su URL, por ejemplo .../<Set>(1). */
  'Direccion@odata.bind'?: string;
  /** Enlace a la entidad de TipoEntidadReparadora (TipoEntidadReparadora): su URL, por ejemplo .../<Set>(1). */
  'TipoEntidadReparadora@odata.bind'?: string;
};
