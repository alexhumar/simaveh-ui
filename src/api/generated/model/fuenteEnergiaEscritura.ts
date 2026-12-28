/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { FuenteEnergia } from './fuenteEnergia';

/**
 * Cuerpo del alta o la edicion de FuenteEnergia: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type FuenteEnergiaEscritura = FuenteEnergia & {
  /** Enlace a la entidad de Marca (Marca): su URL, por ejemplo .../<Set>(1). */
  'Marca@odata.bind'?: string;
  /** Enlace a la entidad de TipoFuenteEnergia (TipoFuenteEnergia): su URL, por ejemplo .../<Set>(1). */
  'TipoFuenteEnergia@odata.bind'?: string;
};
