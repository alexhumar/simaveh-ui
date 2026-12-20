import type { QueryClient } from '@tanstack/vue-query';
import { HttpError } from '../api/http';

/** Escapa un literal de texto para usarlo dentro de un `$filter` OData. */
export const odataString = (value: string) => `'${value.replace(/'/g, "''")}'`;

/** `contains(tolower(Campo),'texto')`, o `undefined` si no hay texto. */
export function containsFilter(field: string, text: string): string | undefined {
  const term = text.trim().toLowerCase();
  return term ? `contains(tolower(${field}),${odataString(term)})` : undefined;
}

/**
 * Invalida todas las queries de un entity set (lista, detalle y navegaciones).
 * Las query keys son la URL partida en segmentos, como las genera orval para Vue: `['simaveh', 'Marcas', params]` y
 * `['simaveh', 'Marcas(', 1, ')', ...]`.
 */
export function invalidateEntitySet(queryClient: QueryClient, entitySet: string) {
  return queryClient.invalidateQueries({
    predicate: ({ queryKey }) =>
      queryKey[0] === 'simaveh' &&
      typeof queryKey[1] === 'string' &&
      (queryKey[1] === entitySet || queryKey[1].startsWith(`${entitySet}(`)),
  });
}

/**
 * Extrae mensajes legibles de un error de la API.
 * - 400 de validacion: la API responde `{ value: string[] }` (el contrato declara `string[]`; se aceptan ambos).
 * - Errores OData: `{ error: { message } }`.
 * - Sin respuesta de la API (status 0): no se pudo conectar.
 */
export function getApiErrorMessages(error: unknown): string[] {
  if (error instanceof HttpError) {
    const data = error.body;
    if (Array.isArray(data)) return data.map(String);
    if (data && typeof data === 'object') {
      const obj = data as { value?: unknown; error?: { message?: string } };
      if (Array.isArray(obj.value)) return obj.value.map(String);
      if (obj.error?.message) return [obj.error.message];
    }
    if (error.status === 401) return ['La sesión venció o no es válida. Volvé a iniciar sesión.'];
    if (error.status === 403) return ['No tenés permiso para realizar esta acción.'];
    if (error.status === 404) return ['El registro no existe.'];
    if (error.status === 0) return ['No se pudo conectar con la API.'];
    return [error.message];
  }
  return [error instanceof Error ? error.message : 'Error inesperado.'];
}
