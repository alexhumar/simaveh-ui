/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Persona } from './persona';
import type { TipoTelefono } from './tipoTelefono';

export interface Telefono {
  /**
   * @minLength 1
   * @maxLength 20
   * @pattern ^\+?[0-9]+([ -][0-9]+)*$
   */
  Numero?: string;
  Id?: number;
  TipoTelefono?: TipoTelefono | null;
  Persona?: Persona | null;
}
