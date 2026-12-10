import type { Signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';

/**
 * Valor de una signal con debounce: arranca con el valor actual y despues sigue a la fuente cuando deja de cambiar
 * durante `ms` milisegundos (ej. el texto de una busqueda). Requiere un contexto de inyeccion.
 */
export function debounced<T>(fuente: Signal<T>, ms: number): Signal<T> {
  return toSignal(toObservable(fuente).pipe(debounceTime(ms)), { initialValue: fuente() });
}
