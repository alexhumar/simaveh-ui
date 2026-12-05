/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { TargetMantenimiento } from './targetMantenimiento';
import type { UbicacionPieza } from './ubicacionPieza';

export type Pieza = TargetMantenimiento & {
  UbicacionPieza?: UbicacionPieza | null;
};
