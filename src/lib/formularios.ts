import { Injectable, signal } from '@angular/core';
import type { Field, FieldTree } from '@angular/forms/signals';
import type { ErrorStateMatcher } from '@angular/material/core';

/**
 * Los errores de validacion se muestran recien despues del primer intento de enviar el formulario; desde ahi se
 * actualizan mientras se escribe. Se provee en cada formulario (`providers: [ErroresAlEnviar, {provide:
 * ErrorStateMatcher, useExisting: ErroresAlEnviar}]`) y lo usan los campos de Material con `[formField]`.
 */
@Injectable()
export class ErroresAlEnviar implements ErrorStateMatcher {
  readonly enviado = signal(false);

  isErrorState(): boolean {
    return false;
  }

  isSignalErrorState(field: Field<unknown> | null): boolean {
    return !!field && this.enviado() && field().invalid();
  }
}

/** Primer mensaje de error de un campo (los de zod llegan con su `message`). */
export function mensajeError(field: FieldTree<unknown>): string | undefined {
  return field().errors()[0]?.message;
}
