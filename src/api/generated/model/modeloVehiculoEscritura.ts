/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ModeloVehiculo } from './modeloVehiculo';

/**
 * Cuerpo del alta o la edicion de ModeloVehiculo: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type ModeloVehiculoEscritura = ModeloVehiculo & {
  /** Enlace a la entidad de Airbags (EquipamientoAirbags): su URL, por ejemplo .../<Set>(1). */
  'Airbags@odata.bind'?: string;
  /** Enlace a la entidad de GrupoModelo (GrupoModelo): su URL, por ejemplo .../<Set>(1). */
  'GrupoModelo@odata.bind'?: string;
  /** Enlace a la entidad de TipoFuenteEnergia (TipoFuenteEnergia): su URL, por ejemplo .../<Set>(1). */
  'TipoFuenteEnergia@odata.bind'?: string;
};
