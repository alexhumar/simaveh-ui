/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Automovil } from './automovil';

/**
 * Cuerpo del alta o la edicion de Automovil: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type AutomovilEscritura = Automovil & {
  /** Enlace a la entidad de ModeloVehiculo (ModeloVehiculo): su URL, por ejemplo .../<Set>(1). */
  'ModeloVehiculo@odata.bind'?: string;
  /** Enlace a la entidad de Usuario (Usuario): su URL, por ejemplo .../<Set>(1). */
  'Usuario@odata.bind'?: string;
};
