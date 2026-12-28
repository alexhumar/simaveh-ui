/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Reparador } from './reparador';

/**
 * Cuerpo del alta o la edicion de Reparador: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type ReparadorEscritura = Reparador & {
  /** Enlace a la entidad de TipoDocumento (TipoDocumento): su URL, por ejemplo .../<Set>(1). */
  'TipoDocumento@odata.bind'?: string;
};
