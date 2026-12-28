/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { PresionNeumatico } from './presionNeumatico';

/**
 * Cuerpo del alta o la edicion de PresionNeumatico: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type PresionNeumaticoEscritura = PresionNeumatico & {
  /** Enlace a la entidad de Neumatico (Neumatico): su URL, por ejemplo .../<Set>(1). */
  'Neumatico@odata.bind'?: string;
};
