import { computed, untracked, type Signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';

const SIN_VALOR: unique symbol = Symbol('sin valor');

/**
 * Valor de una signal con debounce: arranca con el valor de la fuente y despues la sigue cuando deja de cambiar
 * durante `ms` milisegundos (ej. el texto de una busqueda). Requiere un contexto de inyeccion.
 * La fuente no se lee al crearlo sino en la primera lectura: puede depender de inputs (incluso requeridos) que
 * todavia no tienen valor mientras se construye el componente.
 */
export function debounced<T>(fuente: Signal<T>, ms: number): Signal<T> {
  const retrasado = toSignal<T | typeof SIN_VALOR, typeof SIN_VALOR>(toObservable(fuente).pipe(debounceTime(ms)), {
    initialValue: SIN_VALOR,
  });
  let inicial: { valor: T } | undefined;
  return computed(() => {
    const valor = retrasado();
    if (valor !== SIN_VALOR) return valor;
    inicial ??= { valor: untracked(fuente) };
    return inicial.valor;
  });
}
