/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ConstruccionCarcasaNeumatico } from './construccionCarcasaNeumatico';
import type { Marca } from './marca';
import type { TipoVehiculoNeumatico } from './tipoVehiculoNeumatico';

export interface Neumatico {
  /** @nullable */
  Modelo?: string | null;
  Tipo?: TipoVehiculoNeumatico;
  ConstruccionCarcasa?: ConstruccionCarcasaNeumatico;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   * @nullable
   */
  RelacionAnchoAlto?: number | null;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  DiametroLLanta?: number;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  AnchuraSeccionalNominal?: number;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  IndiceCarga?: number;
  /** @nullable */
  IndiceVelocidad?: string | null;
  Id?: number;
  Marca?: Marca | null;
}
