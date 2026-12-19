import type { FieldTree } from '@angular/forms/signals';

/**
 * Primer mensaje de error de un campo, para su `mat-error` (Material decide cuando mostrarlo: al salir del campo o al
 * guardar). Los de las reglas traen su mensaje; los del navegador (ej. una fecha incompleta), no.
 */
export function mensajeError(campo: FieldTree<unknown>): string | undefined {
  const error = campo().errors()[0];
  return error && (error.message ?? 'Valor incompleto o inválido.');
}
