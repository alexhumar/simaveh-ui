/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Persona } from './persona';
import type { TipoTelefono } from './tipoTelefono';

export interface Telefono {
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  Numero?: number;
  Id?: number;
  TipoTelefono?: TipoTelefono | null;
  Persona?: Persona | null;
}
