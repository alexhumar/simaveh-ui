/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Aceite } from './aceite';
import type { EquipamientoAirbags } from './equipamientoAirbags';
import type { FuenteEnergia } from './fuenteEnergia';
import type { GrupoModelo } from './grupoModelo';
import type { PresionNeumatico } from './presionNeumatico';
import type { Repuesto } from './repuesto';
import type { TipoFuenteEnergia } from './tipoFuenteEnergia';

export interface ModeloVehiculo {
  /** @nullable */
  Version?: string | null;
  Id?: number;
  GrupoModelo?: GrupoModelo | null;
  Airbags?: EquipamientoAirbags | null;
  TipoFuenteEnergia?: TipoFuenteEnergia | null;
  AceitesRecomendados?: Aceite[];
  FuentesEnergiaRecomendadas?: FuenteEnergia[];
  RepuestosRecomendados?: Repuesto[];
  PresionesNeumaticoRecomendadas?: PresionNeumatico[];
}
