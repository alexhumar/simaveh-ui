/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ConstruccionCarcasaNeumatico } from './construccionCarcasaNeumatico';
import type { Marca } from './marca';
import type { TipoVehiculoNeumatico } from './tipoVehiculoNeumatico';

export interface Neumatico {
  /** @minLength 1 */
  Modelo?: string;
  Tipo?: TipoVehiculoNeumatico;
  ConstruccionCarcasa?: ConstruccionCarcasaNeumatico;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   * @nullable
   */
  RelacionAnchoAlto?: number | null;
  /**
   * @maximum 2147483647
   * @exclusiveMinimum 0
   */
  DiametroLLanta?: number;
  /**
   * @maximum 2147483647
   * @exclusiveMinimum 0
   */
  AnchuraSeccionalNominal?: number;
  /**
   * @maximum 2147483647
   * @exclusiveMinimum 0
   */
  IndiceCarga?: number;
  /** @minLength 1 */
  IndiceVelocidad?: string;
  Id?: number;
  Marca?: Marca | null;
}
