/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { AccionMantenimiento } from './accionMantenimiento';
import type { Moneda } from './moneda';
import type { Recambio } from './recambio';
import type { Reparador } from './reparador';
import type { ServicioReparador } from './servicioReparador';

export interface Mantenimiento {
  Accion?: AccionMantenimiento;
  /** @minimum 0 */
  MontoRecambio?: number;
  Id?: number;
  Recambio?: Recambio | null;
  MonedaMontoRecambio?: Moneda | null;
  ServicioReparador?: ServicioReparador | null;
  Reparador?: Reparador | null;
}
