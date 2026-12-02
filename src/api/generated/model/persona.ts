/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Telefono } from './telefono';
import type { TipoDocumento } from './tipoDocumento';

export interface Persona {
  /** @nullable */
  Nombre?: string | null;
  /** @nullable */
  Apellido?: string | null;
  /** @nullable */
  NumeroDocumento?: string | null;
  Id?: number;
  TipoDocumento?: TipoDocumento | null;
  Telefonos?: Telefono[];
}
