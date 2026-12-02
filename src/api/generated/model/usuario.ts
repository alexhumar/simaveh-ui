/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Persona } from './persona';
import type { Vehiculo } from './vehiculo';

export type Usuario = Persona & {
  Vehiculos?: Vehiculo[];
};
