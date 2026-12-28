/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Mantenimiento } from './mantenimiento';

/**
 * Cuerpo del alta o la edicion de Mantenimiento: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type MantenimientoEscritura = Mantenimiento & {
  /** Enlace a la entidad de MonedaMontoRecambio (Moneda): su URL, por ejemplo .../<Set>(1). */
  'MonedaMontoRecambio@odata.bind'?: string;
  /** Enlace a la entidad de Recambio (Recambio): su URL, por ejemplo .../<Set>(1). */
  'Recambio@odata.bind'?: string;
  /** Enlace a la entidad de Reparador (Reparador): su URL, por ejemplo .../<Set>(1). */
  'Reparador@odata.bind'?: string;
  /** Enlace a la entidad de ServicioReparador (ServicioReparador): su URL, por ejemplo .../<Set>(1). */
  'ServicioReparador@odata.bind'?: string;
};
