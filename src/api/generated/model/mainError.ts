/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { ErrorDetails } from './errorDetails';
import type { InnerError } from './innerError';

export interface MainError {
  code: string;
  message: string;
  /** @nullable */
  target?: string | null;
  details?: ErrorDetails[];
  innerError?: InnerError;
}
