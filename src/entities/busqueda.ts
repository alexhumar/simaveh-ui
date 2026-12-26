import { formatISO } from 'date-fns';
import { MODEL_NAMESPACE } from '../api/generated/entities';
import { containsFilter } from '../lib/odata';
import { parsearNumero } from '../lib/numero';
import { displayFieldsOf, ENTITIES, searchFieldsOf, type EntityDefinition } from './registry';
import type { FieldMeta } from './types';

/** Como se compara un campo con el texto buscado. */
type ClaseBusqueda = 'texto' | 'numero' | 'fecha';

/** Campo en el que busca el listado: una propiedad propia o un campo de una relacion simple (ruta OData). */
export interface DestinoBusqueda {
  ruta: string;
  clase: ClaseBusqueda;
}

function claseDe(field: FieldMeta | undefined): ClaseBusqueda | undefined {
  switch (field?.kind) {
    case 'string':
      return 'texto';
    case 'integer':
    case 'decimal':
      return 'numero';
    case 'datetime':
      return 'fecha';
    default:
      return undefined;
  }
}

/**
 * Campos en los que busca el listado:
 * - los de texto propios (o los `searchFields` de la config), los numericos y los de fecha;
 * - de cada relacion simple, los campos con los que se muestra en su columna (`displayFieldsOf`). Si la relacion
 *   apunta a un tipo abstracto, la ruta lleva un cast por cada tipo concreto (`Vehiculo/<ns>.Automovil/Patente`),
 *   porque el campo puede no estar en el tipo base.
 * Los enums y los booleanos no se buscan.
 */
export function destinosBusqueda(definition: EntityDefinition): DestinoBusqueda[] {
  const destinos = new Map<string, DestinoBusqueda>();
  const agregar = (ruta: string, clase: ClaseBusqueda | undefined) => {
    if (clase && !destinos.has(ruta)) destinos.set(ruta, { ruta, clase });
  };

  for (const nombre of searchFieldsOf(definition)) agregar(nombre, 'texto');
  for (const field of definition.fields) if (claseDe(field) !== 'texto') agregar(field.name, claseDe(field));

  for (const navegacion of definition.navigations) {
    // Solo las relaciones que son columnas del listado (todas las simples, salvo que la config elija columnas).
    if (navegacion.collection || (definition.listColumns && !definition.listColumns.includes(navegacion.name)))
      continue;
    for (const set of navegacion.targetSets) {
      const destino = ENTITIES[set as keyof typeof ENTITIES];
      if (!destino) continue;
      const prefijo =
        destino.type === navegacion.targetType
          ? navegacion.name
          : `${navegacion.name}/${MODEL_NAMESPACE}.${destino.type}`;
      for (const nombre of displayFieldsOf(destino.type, destino.fields)) {
        agregar(`${prefijo}/${nombre}`, claseDe(destino.fields.find((f) => f.name === nombre)));
      }
    }
  }
  return [...destinos.values()];
}

/** `1500` o `1.500` -> 1500. Otro texto (decimales, signos, letras) -> undefined. */
function enteroDe(term: string): number | undefined {
  if (!/^\d+$/.test(term) && !/^\d{1,3}(\.\d{3})+$/.test(term)) return undefined;
  const n = parsearNumero(term);
  return n !== null && Number.isSafeInteger(n) ? n : undefined;
}

/** `20/12/2026` -> el dia completo en la hora local, como literales ISO con zona horaria. Fecha invalida -> undefined. */
function diaDe(term: string): { desde: string; hasta: string } | undefined {
  const partes = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(term);
  if (!partes) return undefined;
  const [dia, mes, anio] = partes.slice(1).map(Number) as [number, number, number];
  const fecha = new Date(anio, mes - 1, dia);
  if (fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 || fecha.getDate() !== dia) return undefined;
  return { desde: formatISO(fecha), hasta: formatISO(new Date(anio, mes - 1, dia + 1)) };
}

/**
 * `$filter` de la busqueda del listado: el texto en los campos de texto (propios y de las relaciones), y ademas,
 * si es un entero, igualdad en los numericos, o si es una fecha `dd/mm/aaaa`, ese dia en los de fecha.
 * Una fila aparece si coincide en alguno. Los selectores del formulario usan `searchFilter` (sin relaciones).
 */
export function listSearchFilter(definition: EntityDefinition, text: string): string | undefined {
  const term = text.trim();
  if (!term) return undefined;
  const entero = enteroDe(term);
  const dia = diaDe(term);
  const clauses = destinosBusqueda(definition).flatMap(({ ruta, clase }) => {
    if (clase === 'texto') return [containsFilter(ruta, term)!];
    if (clase === 'numero' && entero !== undefined) return [`${ruta} eq ${entero}`];
    if (clase === 'fecha' && dia) return [`${ruta} ge ${dia.desde} and ${ruta} lt ${dia.hasta}`];
    return [];
  });
  return clauses.length ? clauses.map((c) => `(${c})`).join(' or ') : 'false';
}

/** Texto del cuadro de busqueda segun lo que se puede buscar; undefined si no hay donde buscar. */
export function placeholderBusqueda(definition: EntityDefinition): string | undefined {
  const destinos = destinosBusqueda(definition);
  if (!destinos.length) return undefined;
  if (destinos.some((d) => d.clase === 'texto')) return 'Buscar...';
  if (destinos.every((d) => d.ruta === definition.key.name)) return 'Buscar por Id...';
  return 'Buscar por número o fecha...';
}
