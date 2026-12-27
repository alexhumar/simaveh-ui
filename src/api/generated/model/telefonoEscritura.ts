/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Telefono } from './telefono';

/**
 * Cuerpo del alta o la edicion de Telefono: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type TelefonoEscritura = Telefono & {
  /** Enlace a la entidad de Persona (Persona): su URL, por ejemplo .../<Set>(1). */
  'Persona@odata.bind'?: string;
  /** Enlace a la entidad de TipoTelefono (TipoTelefono): su URL, por ejemplo .../<Set>(1). */
  'TipoTelefono@odata.bind'?: string;
};
