/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ServicioReparador } from './servicioReparador';

/**
 * Cuerpo del alta o la edicion de ServicioReparador: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type ServicioReparadorEscritura = ServicioReparador & {
  /** Enlace a la entidad de EntidadReparadora (EntidadReparadora): su URL, por ejemplo .../<Set>(1). */
  'EntidadReparadora@odata.bind'?: string;
  /** Enlace a la entidad de MonedaMontoManoObra (Moneda): su URL, por ejemplo .../<Set>(1). */
  'MonedaMontoManoObra@odata.bind'?: string;
  /** Enlace a la entidad de Vehiculo (Vehiculo): su URL, por ejemplo .../<Set>(1). */
  'Vehiculo@odata.bind'?: string;
};
