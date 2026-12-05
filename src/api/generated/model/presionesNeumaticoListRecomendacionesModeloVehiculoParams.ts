/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { CountParameter } from './countParameter';
import type { FilterParameter } from './filterParameter';
import type { SkipParameter } from './skipParameter';
import type { TopParameter } from './topParameter';

export type PresionesNeumaticoListRecomendacionesModeloVehiculoParams = {
  /**
   * Show only the first n items
   * @minimum 0
   */
  $top?: TopParameter;
  /**
   * Skip the first n items
   * @minimum 0
   */
  $skip?: SkipParameter;
  /** Filter items by property values */
  $filter?: FilterParameter;
  /** Include count of items */
  $count?: CountParameter;
  /** Order items by property values */
  $orderby?: string[];
  /** Select properties to be returned */
  $select?: string[];
  /** Expand related entities */
  $expand?: string[];
};
