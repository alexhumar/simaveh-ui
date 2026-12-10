import { Injectable, effect, signal, type Provider, type Signal } from '@angular/core';
import type { Field, FieldTree } from '@angular/forms/signals';
import { ErrorStateMatcher } from '@angular/material/core';
import type { MatInput } from '@angular/material/input';

/**
 * Los errores de validacion se muestran recien despues del primer intento de enviar el formulario; desde ahi se
 * actualizan mientras se escribe. Se provee en cada formulario con `providers: [provideErroresAlEnviar()]`, y lo usan
 * los campos de Material con `[formField]`. Al enviar: `inject(ErroresAlEnviar).enviado.set(true)`.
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

/** Providers de un formulario: `ErroresAlEnviar` como el `ErrorStateMatcher` de sus campos de Material. */
export function provideErroresAlEnviar(): Provider[] {
  return [ErroresAlEnviar, { provide: ErrorStateMatcher, useExisting: ErroresAlEnviar }];
}

/** Primer mensaje de error de un campo (los de zod llegan con su `message`). */
export function mensajeError(field: FieldTree<unknown>): string | undefined {
  return field().errors()[0]?.message;
}

/**
 * Lleva el estado de error a los `matInput` de un control propio (numero, fecha y hora, relacion). Esos inputs no tienen
 * `NgControl` (el `[formField]` esta en el control, no en el input), y sin el MatInput nunca recalcula `errorState`: su
 * `errorStateMatcher` no se consultaba, y ni el `mat-error` ni el borde rojo aparecian. Llamar en el constructor.
 */
export function sincronizarErrorState(inputs: Signal<readonly MatInput[]>, enError: Signal<boolean>): void {
  effect(() => {
    const error = enError();
    for (const input of inputs()) {
      if (input.errorState === error) continue;
      input.errorState = error;
      input.stateChanges.next();
    }
  });
}
