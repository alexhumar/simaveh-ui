import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { QueryClient, injectMutation, injectQuery, keepPreviousData } from '@tanstack/angular-query';
import { httpClient } from '../../../api/http';
import { addReference, crearDesdePadre, removeReference, setReference } from '../../../api/references';
import type { EntitySet } from '../../../api/generated/entities';
import { ENTITY_API } from '../../../api/generated/entity-api';
import { getListProximosMantenimientosQueryKey } from '../../../api/generated/endpoints/proximos-mantenimientos/proximos-mantenimientos';
import { ENTITIES, formatKey } from '../../../entities/registry';
import type { EntityKey, EntityRecord, ODataCollection, ODataListParams } from '../../../entities/types';
import { invalidateEntitySet } from '../../../lib/odata';

/**
 * Consultas y mutaciones genericas sobre las funciones CRUD generadas (ENTITY_API). Se llaman en un contexto de
 * inyeccion (campos de un componente). Los parametros que cambian se pasan como funcion, asi la consulta los sigue.
 * Las query keys siguen el formato de orval (la URL), asi `invalidateEntitySet` invalida por igual lo generado y lo
 * generico.
 */
const entityApi = (set: EntitySet) => ENTITY_API[set];

/**
 * Sets que la API modifica como efecto de escribir otro: guardar un servicio reparador sube el kilometraje de su
 * automovil (aunque no se haya tocado la relacion), asi que hay que volver a leer los automoviles.
 */
const INVALIDACIONES_DERIVADAS: Partial<Record<EntitySet, EntitySet[]>> = {
  ServiciosReparadores: ['Automoviles'],
};

/**
 * Invalida los sets escritos, los que la API modifica por efecto de esos (INVALIDACIONES_DERIVADAS) y los proximos
 * mantenimientos del inicio, que dependen de vehiculos, servicios, mantenimientos, repuestos, kits y periodicidades.
 */
function invalidarEscritura(queryClient: QueryClient, sets: EntitySet[]) {
  const todos = new Set(sets.flatMap((s) => [s, ...(INVALIDACIONES_DERIVADAS[s] ?? [])]));
  return Promise.all([
    ...[...todos].map((s) => invalidateEntitySet(queryClient, s)),
    queryClient.invalidateQueries({ queryKey: getListProximosMantenimientosQueryKey() }),
  ]);
}

/** Segmento OData de una entidad: `Marcas(1)`, `Monedas('ARS')`. */
export const entityUrl = (set: EntitySet, key: EntityKey) => `${set}(${formatKey(ENTITIES[set], key)})`;

/** Valor que se lee al usarse (una signal, un input o una funcion): asi la consulta sigue sus cambios. */
type Valor<T> = () => T;

/** Pagina de un entity set. Mientras carga la siguiente se siguen mostrando los datos anteriores. */
export function injectEntityList(set: Valor<EntitySet>, params: Valor<ODataListParams>) {
  const http = inject(HttpClient);
  return injectQuery(() => {
    const s = set();
    const p = params();
    return {
      queryKey: [`/simaveh/${s}`, p],
      queryFn: ({ signal }) => entityApi(s).list(p, http, signal),
      placeholderData: keepPreviousData,
    };
  });
}

/** Una entidad por clave (deshabilitada mientras no haya clave). */
export function injectEntity(
  set: Valor<EntitySet>,
  key: Valor<EntityKey | undefined>,
  params?: Valor<{ $expand?: string[] } | undefined>,
) {
  const http = inject(HttpClient);
  return injectQuery(() => {
    const s = set();
    const k = key();
    const p = params?.();
    return {
      queryKey: [`/simaveh/${k === undefined ? s : entityUrl(s, k)}`, p],
      queryFn: ({ signal }) => entityApi(s).get(k!, p, http, signal),
      enabled: k !== undefined,
    };
  });
}

/** Elementos de una navegacion de coleccion: GET `/simaveh/Marcas(1)/Categorias`. */
export function injectNavigationCollection(
  set: Valor<EntitySet>,
  key: Valor<EntityKey>,
  navigation: Valor<string>,
  params: Valor<ODataListParams>,
) {
  const http = inject(HttpClient);
  return injectQuery(() => {
    const url = `/simaveh/${entityUrl(set(), key())}/${navigation()}`;
    const p = params();
    return {
      queryKey: [url, p],
      queryFn: ({ signal }) =>
        httpClient<ODataCollection>({ url, method: 'GET', params: p as Record<string, unknown>, signal }, http),
      placeholderData: keepPreviousData,
    };
  });
}

export function injectDeleteEntity(set: Valor<EntitySet>) {
  const http = inject(HttpClient);
  const queryClient = inject(QueryClient);
  return injectMutation(() => ({
    mutationFn: (key: EntityKey) => entityApi(set()).remove(key, http),
    onSuccess: () => invalidarEscritura(queryClient, [set()]),
  }));
}

export interface ReferenceChange {
  navigation: string;
  targetSet: EntitySet;
  targetKey: EntityKey;
}

/** Alta a traves del padre: POST /{setPadre}({clavePadre})/{navegacionPadre}; el registro nace vinculado. */
export interface CrearDesdePadre {
  setPadre: EntitySet;
  clavePadre: EntityKey;
  navegacionPadre: string;
}

export interface SaveEntityInput {
  key?: EntityKey;
  data: EntityRecord;
  references: ReferenceChange[];
  /** Solo en altas: crear a traves del padre (ej. un Usuario crea un Servicio desde su Automovil). */
  crearDesde?: CrearDesdePadre;
}

/** Error al asignar relaciones despues de haber guardado la entidad. */
export class ReferenceAssignmentError extends Error {
  readonly key: EntityKey;
  readonly failed: { navigation: string; error: unknown }[];

  constructor(key: EntityKey, failed: { navigation: string; error: unknown }[]) {
    super('La entidad se guardo, pero no se pudieron asignar algunas relaciones.');
    this.key = key;
    this.failed = failed;
  }
}

/**
 * Alta o edicion: POST/PATCH con los campos y luego PUT `$ref` por cada relacion simple cambiada
 * (la API no acepta relaciones en el cuerpo).
 */
export function injectSaveEntity(setActual: Valor<EntitySet>) {
  const http = inject(HttpClient);
  const queryClient = inject(QueryClient);
  return injectMutation(() => ({
    mutationFn: async ({ key, data, references, crearDesde }: SaveEntityInput): Promise<EntityKey> => {
      const set = setActual();
      const definition = ENTITIES[set];
      let savedKey = key;
      if (key === undefined) {
        const created = crearDesde
          ? await crearDesdePadre(
              http,
              entityUrl(crearDesde.setPadre, crearDesde.clavePadre),
              crearDesde.navegacionPadre,
              data,
            )
          : await entityApi(set).create(data, http);
        savedKey = created[definition.key.name] as EntityKey;
      } else {
        await entityApi(set).update(key, data, http);
      }
      const failed: { navigation: string; error: unknown }[] = [];
      for (const ref of references) {
        try {
          await setReference(http, entityUrl(set, savedKey!), ref.navigation, entityUrl(ref.targetSet, ref.targetKey));
        } catch (error) {
          failed.push({ navigation: ref.navigation, error });
        }
      }
      if (failed.length) throw new ReferenceAssignmentError(savedKey!, failed);
      return savedKey!;
    },
    onSettled: async (_data: EntityKey | undefined, _error: Error | null, variables: SaveEntityInput) => {
      await invalidarEscritura(queryClient, [
        setActual(),
        ...variables.references.map((r) => r.targetSet),
        ...(variables.crearDesde ? [variables.crearDesde.setPadre] : []),
      ]);
    },
  }));
}

interface ReferenciaObjetivo {
  targetSet: EntitySet;
  targetKey: EntityKey;
}

/** Agregar / quitar elementos de una navegacion de coleccion. */
export function injectCollectionReference(set: Valor<EntitySet>, key: Valor<EntityKey>, navigation: Valor<string>) {
  const http = inject(HttpClient);
  const queryClient = inject(QueryClient);
  const invalidate = (targetSet: EntitySet) => invalidarEscritura(queryClient, [set(), targetSet]);

  const add = injectMutation(() => ({
    mutationFn: ({ targetSet, targetKey }: ReferenciaObjetivo) =>
      addReference(http, entityUrl(set(), key()), navigation(), entityUrl(targetSet, targetKey)),
    onSuccess: (_d: void, v: ReferenciaObjetivo) => invalidate(v.targetSet),
  }));
  const remove = injectMutation(() => ({
    mutationFn: ({ targetSet, targetKey }: ReferenciaObjetivo) =>
      removeReference(http, entityUrl(set(), key()), navigation(), formatKey(ENTITIES[targetSet], targetKey)),
    onSuccess: (_d: void, v: ReferenciaObjetivo) => invalidate(v.targetSet),
  }));
  return { add, remove };
}
