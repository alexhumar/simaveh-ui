import {
  displayEntity,
  fieldLabel,
  formatValue,
  searchFilter,
  type EntityDefinition,
} from '../../../entities/registry';
import type { EntityRecord, ODataListParams } from '../../../entities/types';
import type { OrdenListado } from './estado-listado';

/** Columnas del listado generico y parametros OData de su consulta. */

export interface Columna {
  name: string;
  label: string;
  sortable: boolean;
  render: (entity: EntityRecord) => string;
}

/** Id primero, luego campos y relaciones simples; o las de `listColumns`, en ese orden, si la entidad las define. */
export function columnasDe(definition: EntityDefinition): Columna[] {
  const campos: Columna[] = definition.fields.map((f) => ({
    name: f.name,
    label: fieldLabel(f.name),
    sortable: true,
    render: (e) => formatValue(e[f.name], f),
  }));
  const relaciones: Columna[] = definition.navigations
    .filter((n) => !n.collection)
    .map((n) => ({
      name: n.name,
      label: fieldLabel(n.name),
      sortable: false,
      render: (e) => displayEntity(e[n.name] as EntityRecord | null, n.targetType),
    }));
  const todas = [...campos, ...relaciones].sort((a, b) => Number(b.name === 'Id') - Number(a.name === 'Id'));
  if (!definition.listColumns) return todas;
  return definition.listColumns.map((name) => todas.find((c) => c.name === name)).filter((c): c is Columna => !!c);
}

export interface PaginaListado {
  pagina: number;
  tam: number;
  orden: OrdenListado;
  busqueda: string;
}

/** Una pagina del listado: busqueda, orden, total y `$expand` de las relaciones simples que se muestran. */
export function consultaListado(
  definition: EntityDefinition,
  columnas: Columna[],
  { pagina, tam, orden, busqueda }: PaginaListado,
): ODataListParams {
  const expand = definition.navigations.filter((n) => !n.collection && columnas.some((c) => c.name === n.name));
  return {
    $top: tam,
    $skip: (pagina - 1) * tam,
    $count: true,
    $filter: searchFilter(definition, busqueda),
    $orderby: [`${orden.field}${orden.desc ? ' desc' : ''}`],
    $expand: expand.length ? expand.map((n) => n.name) : undefined,
  };
}

/** Encabezado de una columna, con su `aria-sort`: sin valor si no se ordena por ella, `none` si no es la del orden. */
export interface Encabezado extends Columna {
  ariaSort: 'ascending' | 'descending' | 'none' | undefined;
}

export const encabezadosDe = (columnas: Columna[], orden: OrdenListado): Encabezado[] =>
  columnas.map((c) => ({
    ...c,
    ariaSort: !c.sortable ? undefined : orden.field !== c.name ? 'none' : orden.desc ? 'descending' : 'ascending',
  }));
