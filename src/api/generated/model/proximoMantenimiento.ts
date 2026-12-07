/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { EstadoProximoMantenimiento } from './estadoProximoMantenimiento';

export interface ProximoMantenimiento {
  vehiculoId: number;
  /** Patente del vehiculo. */
  vehiculo: string;
  repuestoId: number;
  /** Codigo identificador del repuesto. */
  repuesto: string;
  /**
   * Lo que se mantiene (pieza, aceite o fluido).
   * @nullable
   */
  targetMantenimiento?: string | null;
  estado: EstadoProximoMantenimiento;
  /** Mayor kilometraje conocido: el del vehiculo o el de sus servicios. */
  kilometrajeActual: number;
  /** Nunca se reemplazo: se cuenta desde 0 km y el 1/1 del anio de fabricacion. */
  sinHistorial: boolean;
  /** @nullable */
  kilometrajeUltimoReemplazo?: number | null;
  /**
   * Fecha de fin del servicio del ultimo reemplazo.
   * @nullable
   */
  fechaUltimoReemplazo?: string | null;
  /**
   * Vacio si la periodicidad no tiene kilometros.
   * @nullable
   */
  kilometrajeVencimiento?: number | null;
  /**
   * Vacia si la periodicidad no tiene plazo de tiempo.
   * @nullable
   */
  fechaVencimiento?: string | null;
  /**
   * Negativo si ya vencio.
   * @nullable
   */
  kilometrosRestantes?: number | null;
  /**
   * Negativo si ya vencio.
   * @nullable
   */
  diasRestantes?: number | null;
}
