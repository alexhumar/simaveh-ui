/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { GrupoModelo } from './grupoModelo';

/**
 * Cuerpo del alta o la edicion de GrupoModelo: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type GrupoModeloEscritura = GrupoModelo & {
  /** Enlace a la entidad de Marca (Marca): su URL, por ejemplo .../<Set>(1). */
  'Marca@odata.bind'?: string;
};
