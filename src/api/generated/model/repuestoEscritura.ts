/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Repuesto } from './repuesto';

/**
 * Cuerpo del alta o la edicion de Repuesto: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type RepuestoEscritura = Repuesto & {
  /** Enlace a la entidad de Marca (Marca): su URL, por ejemplo .../<Set>(1). */
  'Marca@odata.bind'?: string;
  /** Enlace a la entidad de TargetMantenimiento (TargetMantenimiento): su URL, por ejemplo .../<Set>(1). */
  'TargetMantenimiento@odata.bind'?: string;
};
