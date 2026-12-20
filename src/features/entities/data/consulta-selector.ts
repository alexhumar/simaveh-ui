import type { EntitySet } from '../../../api/generated/entities';
import {
  defaultSortOf,
  displayEntity,
  displayFieldsOf,
  keyOf,
  searchFilter,
  type EntityDefinition,
} from '../../../entities/registry';
import type { EntityKey, EntityRecord, ODataListParams } from '../../../entities/types';
import type { EntityRef } from '../EntitySelect.vue';

/** Consulta y opciones del selector de relaciones (`EntitySelect`). */

/** Cuantas opciones se piden por busqueda. */
const OPCIONES_POR_BUSQUEDA = 20;

/** Primeras opciones que coinciden con la busqueda, en el orden inicial de la entidad, solo con lo que se muestra. */
export function consultaSelector(definition: EntityDefinition, busqueda: string): ODataListParams {
  const display = displayFieldsOf(definition.type, definition.fields).filter((n) =>
    definition.fields.some((f) => f.name === n),
  );
  return {
    $top: OPCIONES_POR_BUSQUEDA,
    $filter: searchFilter(definition, busqueda),
    $orderby: [defaultSortOf(definition)],
    $select: [...new Set([definition.key.name, ...display])],
  };
}

/** Opciones del selector, sin las claves excluidas (ej. elementos ya agregados a una coleccion). */
export function opcionesDe(
  definition: EntityDefinition,
  set: EntitySet,
  entidades: EntityRecord[],
  excluir: readonly EntityKey[],
): EntityRef[] {
  return entidades
    .map((e) => ({ set, key: keyOf(definition, e), label: displayEntity(e, definition.type) }))
    .filter((o) => !excluir.includes(o.key));
}
