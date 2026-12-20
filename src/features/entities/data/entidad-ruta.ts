import { entityBySlug, type EntityDefinition } from '../../../entities/registry';
import type { EntityKey } from '../../../entities/types';

/** Segmento de la URL del alta (`/:slug/nueva`): no es una clave. */
export const SEGMENTO_ALTA = 'nueva';

/**
 * Clave tipada a partir del segmento de la URL, o `undefined` si no es valida para la entidad: las numericas son
 * enteros sin signo; las de texto, cualquier texto no vacio.
 */
export function claveDeUrl(definition: Pick<EntityDefinition, 'key'>, segmento: string): EntityKey | undefined {
  if (definition.key.kind === 'string') return segmento !== '' ? segmento : undefined;
  return /^\d+$/.test(segmento) ? Number(segmento) : undefined;
}

/** Segmento final de la edicion (`/:slug/:id/editar`). */
export const SEGMENTO_EDICION = 'editar';

/**
 * La URL de una entidad es valida si el slug es un entity set y el resto tiene una de las formas de sus pantallas:
 * `/marcas`, `/marcas/nueva`, `/marcas/7` y `/marcas/7/editar` (o `/monedas/ARS` con clave de texto).
 */
export function urlDeEntidadValida(segmentos: readonly string[]): boolean {
  const [slug, segundo, tercero, ...resto] = segmentos;
  const definition = entityBySlug(slug);
  if (!definition || resto.length > 0) return false;
  if (segundo === undefined) return true;
  if (tercero === undefined) return segundo === SEGMENTO_ALTA || claveDeUrl(definition, segundo) !== undefined;
  return tercero === SEGMENTO_EDICION && segundo !== SEGMENTO_ALTA && claveDeUrl(definition, segundo) !== undefined;
}
