/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { TipoAirbagLateral } from './tipoAirbagLateral';

export interface EquipamientoAirbags {
  Id?: string;
  Conductor?: boolean;
  Acompanante?: boolean;
  DelanteroIzquierdo?: TipoAirbagLateral;
  DelanteroDerecho?: TipoAirbagLateral;
  TraseroIzquierdo?: TipoAirbagLateral;
  TraseroDerecho?: TipoAirbagLateral;
}
