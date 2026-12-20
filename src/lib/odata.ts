import { HttpErrorResponse } from '@angular/common/http';
import type { QueryClient } from '@tanstack/angular-query';

/** Escapa un literal de texto para usarlo dentro de un `$filter` OData. */
export const odataString = (value: string) => `'${value.replace(/'/g, "''")}'`;

/** `contains(tolower(Campo),'texto')`, o `undefined` si no hay texto. */
export function containsFilter(field: string, text: string): string | undefined {
  const term = text.trim().toLowerCase();
  return term ? `contains(tolower(${field}),${odataString(term)})` : undefined;
}

/**
 * Invalida todas las queries de un entity set (lista, detalle y navegaciones).
 * Las query keys generadas por orval empiezan con la URL: `/simaveh/Marcas`, `/simaveh/Marcas(1)`, ...
 */
export function invalidateEntitySet(queryClient: QueryClient, entitySet: string) {
  const prefix = `/simaveh/${entitySet}`;
  return queryClient.invalidateQueries({
    predicate: ({ queryKey }) =>
      typeof queryKey[0] === 'string' && (queryKey[0] === prefix || queryKey[0].startsWith(`${prefix}(`)),
  });
}

/**
 * Extrae mensajes legibles de un error de la API.
 * - Errores con cuerpo (400, 409, 429, 500): `string[]`, como declara el contrato (API 0.16.0 o posterior).
 * - Compatibilidad con la API anterior a la 0.16.0: el 400 de las rutas OData llegaba como `{ value: string[] }` y
 *   el de una opcion de consulta invalida como error de OData, `{ error: { message } }`.
 * - Sin respuesta de la API (status 0): no se pudo conectar.
 */
export function getApiErrorMessages(error: unknown): string[] {
  if (error instanceof HttpErrorResponse) {
    const data = error.error as unknown;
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
