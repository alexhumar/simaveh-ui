/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Cuenta } from './cuenta';

export interface RespuestaLogin {
  token: string;
  expiraEn: string;
  cuenta: Cuenta;
}
