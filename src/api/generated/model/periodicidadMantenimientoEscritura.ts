/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { PeriodicidadMantenimiento } from './periodicidadMantenimiento';

/**
 * Cuerpo del alta o la edicion de PeriodicidadMantenimiento: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type PeriodicidadMantenimientoEscritura = PeriodicidadMantenimiento & {
  /** Enlace a la entidad de ModeloVehiculo (ModeloVehiculo): su URL, por ejemplo .../<Set>(1). */
  'ModeloVehiculo@odata.bind'?: string;
  /** Enlace a la entidad de Repuesto (Repuesto): su URL, por ejemplo .../<Set>(1). */
  'Repuesto@odata.bind'?: string;
};
