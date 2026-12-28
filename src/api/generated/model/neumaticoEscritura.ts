/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Neumatico } from './neumatico';

/**
 * Cuerpo del alta o la edicion de Neumatico: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type NeumaticoEscritura = Neumatico & {
  /** Enlace a la entidad de Marca (Marca): su URL, por ejemplo .../<Set>(1). */
  'Marca@odata.bind'?: string;
};
