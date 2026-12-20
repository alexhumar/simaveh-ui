/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Telefono } from './telefono';
import type { TipoDocumento } from './tipoDocumento';

export interface Persona {
  /** @minLength 1 */
  Nombre?: string;
  /** @minLength 1 */
  Apellido?: string;
  /** @minLength 1 */
  NumeroDocumento?: string;
  Id?: number;
  TipoDocumento?: TipoDocumento | null;
  Telefonos?: Telefono[];
}
