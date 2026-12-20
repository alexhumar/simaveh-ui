import { useQueries } from '@tanstack/vue-query';
import { computed, toValue, type MaybeRefOrGetter } from 'vue';
import { getListUsuarioQueryOptions } from '../../api/generated/endpoints/usuarios/usuarios';
import { displayEntity, displayFieldsOf } from '../../entities/registry';
import type { EntityRecord } from '../../entities/types';

/** La API devuelve a lo sumo 25 elementos por respuesta: los ids se piden en tandas de ese tamaño. */
const TANDA = 25;

/** Ids sin repetir, ordenados y partidos en tandas de `tamanio`. */
export function tandas(ids: readonly number[], tamanio = TANDA): number[][] {
  const unicos = [...new Set(ids)].sort((a, b) => a - b);
  return Array.from({ length: Math.ceil(unicos.length / tamanio) }, (_, i) =>
    unicos.slice(i * tamanio, (i + 1) * tamanio),
  );
}

/**
 * Texto de cada Usuario del dominio, por id, con un pedido por tanda (`Id eq 1 or Id eq 2 ...`) en lugar de uno por
 * id. Mientras carga, o si falla, el id no esta en el mapa.
 */
export function useNombresUsuarios(ids: MaybeRefOrGetter<readonly number[]>) {
  const usuarios = useQueries({
    queries: computed(() =>
      tandas(toValue(ids)).map((tanda) =>
        getListUsuarioQueryOptions({
          $filter: tanda.map((id) => `Id eq ${id}`).join(' or '),
          $select: ['Id', ...displayFieldsOf('Usuario')],
        }),
      ),
    ),
  });
  return computed(
    () =>
      new Map(
        usuarios.value
          .flatMap((r) => r.data?.value ?? [])
          .map((u) => [u.Id, displayEntity(u as EntityRecord, 'Usuario')]),
      ),
  );
}
