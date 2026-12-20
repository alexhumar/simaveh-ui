import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type QueryKey,
} from '@tanstack/vue-query';
import { computed, toValue, type MaybeRefOrGetter } from 'vue';
import { getListProximosMantenimientosQueryKey } from '../../../api/generated/endpoints/proximos-mantenimientos/proximos-mantenimientos';
import type { EntitySet } from '../../../api/generated/entities';
import { ENTITY_API } from '../../../api/generated/entity-api';
import { httpClient } from '../../../api/http';
import { addReference, crearDesdePadre, removeReference, setReference } from '../../../api/references';
import { ENTITIES, formatKey } from '../../../entities/registry';
import type { EntityKey, EntityRecord, ODataCollection, ODataListParams } from '../../../entities/types';
import { invalidateEntitySet } from '../../../lib/odata';

/**
 * Consultas y mutaciones genericas sobre las funciones CRUD generadas (ENTITY_API). Lo que cambia se pasa como ref o
 * como funcion (`() => props.set`), asi la consulta lo sigue.
 * Las query keys siguen el formato de orval (la URL partida en segmentos), asi `invalidateEntitySet` invalida por igual
 * lo generado y lo generico.
 */

/** Segmento OData de una entidad: `Marcas(1)`, `Monedas('ARS')`. */
export const entityUrl = (set: EntitySet, key: EntityKey) => `${set}(${formatKey(ENTITIES[set], key)})`;

/** `['simaveh', 'Marcas(', 1, ')']`, igual que las generadas. */
function claveDeEntidad(set: EntitySet, key: EntityKey | undefined): QueryKey {
  const comilla = ENTITIES[set].key.kind === 'string' ? "'" : '';
  return ['simaveh', `${set}(${comilla}`, key, `${comilla})`];
}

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

/** Pagina de un entity set. Mientras carga la siguiente se siguen mostrando los datos anteriores. */
export function useEntityList(set: MaybeRefOrGetter<EntitySet>, params: MaybeRefOrGetter<ODataListParams>) {
  return useQuery(
    computed(() => {
      const s = toValue(set);
      const p = toValue(params);
      return {
        queryKey: ['simaveh', s, p],
        queryFn: ({ signal }: { signal: AbortSignal }) => ENTITY_API[s].list(p, signal),
        // Solo del mismo set: las claves de otro no sirven (selector de un tipo abstracto al cambiar de tipo).
        placeholderData: (anterior: ODataCollection | undefined, consulta?: { queryKey: QueryKey }) =>
          consulta?.queryKey[1] === s ? anterior : undefined,
      };
    }),
  );
}

/** Una entidad por clave (deshabilitada mientras no haya clave). */
export function useEntity(
  set: MaybeRefOrGetter<EntitySet>,
  key: MaybeRefOrGetter<EntityKey | undefined>,
  params?: MaybeRefOrGetter<{ $expand?: string[] } | undefined>,
) {
  return useQuery(
    computed(() => {
      const s = toValue(set);
      const k = toValue(key);
      const p = toValue(params);
      return {
        queryKey: [...claveDeEntidad(s, k), p],
        queryFn: ({ signal }: { signal: AbortSignal }) => ENTITY_API[s].get(k!, p, signal),
        enabled: k !== undefined,
      };
    }),
  );
}

/** Elementos de una navegacion de coleccion: GET `/simaveh/Marcas(1)/Categorias`. */
export function useNavigationCollection(
  set: MaybeRefOrGetter<EntitySet>,
  key: MaybeRefOrGetter<EntityKey>,
  navigation: MaybeRefOrGetter<string>,
  params: MaybeRefOrGetter<ODataListParams>,
) {
  return useQuery(
    computed(() => {
      const s = toValue(set);
      const k = toValue(key);
      const n = toValue(navigation);
      const p = toValue(params);
      return {
        queryKey: [...claveDeEntidad(s, k), n, p],
        queryFn: ({ signal }: { signal: AbortSignal }) =>
          httpClient<ODataCollection>({ url: `/simaveh/${entityUrl(s, k)}/${n}`, method: 'GET', params: p, signal }),
        placeholderData: keepPreviousData,
      };
    }),
  );
}

export function useDeleteEntity(set: MaybeRefOrGetter<EntitySet>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (key: EntityKey) => ENTITY_API[toValue(set)].remove(key),
    onSuccess: () => invalidarEscritura(queryClient, [toValue(set)]),
  });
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
export function useSaveEntity(setActual: MaybeRefOrGetter<EntitySet>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ key, data, references, crearDesde }: SaveEntityInput): Promise<EntityKey> => {
      const set = toValue(setActual);
      let savedKey = key;
      if (savedKey === undefined) {
        const created = crearDesde
          ? await crearDesdePadre(
              entityUrl(crearDesde.setPadre, crearDesde.clavePadre),
              crearDesde.navegacionPadre,
              data,
            )
          : await ENTITY_API[set].create(data);
        savedKey = created[ENTITIES[set].key.name] as EntityKey;
      } else {
        await ENTITY_API[set].update(savedKey, data);
      }
      const failed: { navigation: string; error: unknown }[] = [];
      for (const ref of references) {
        try {
          await setReference(entityUrl(set, savedKey), ref.navigation, entityUrl(ref.targetSet, ref.targetKey));
        } catch (error) {
          failed.push({ navigation: ref.navigation, error });
        }
      }
      if (failed.length) throw new ReferenceAssignmentError(savedKey, failed);
      return savedKey;
    },
    onSettled: async (_data, _error, variables) => {
      await invalidarEscritura(queryClient, [
        toValue(setActual),
        ...variables.references.map((r) => r.targetSet),
        ...(variables.crearDesde ? [variables.crearDesde.setPadre] : []),
      ]);
    },
  });
}

interface ReferenciaObjetivo {
  targetSet: EntitySet;
  targetKey: EntityKey;
}

/** Agregar / quitar elementos de una navegacion de coleccion. */
export function useCollectionReference(
  set: MaybeRefOrGetter<EntitySet>,
  key: MaybeRefOrGetter<EntityKey>,
  navigation: MaybeRefOrGetter<string>,
) {
  const queryClient = useQueryClient();
  const propia = () => entityUrl(toValue(set), toValue(key));
  const onSuccess = (_data: unknown, { targetSet }: ReferenciaObjetivo) =>
    invalidarEscritura(queryClient, [toValue(set), targetSet]);

  const add = useMutation({
    mutationFn: ({ targetSet, targetKey }: ReferenciaObjetivo) =>
      addReference(propia(), toValue(navigation), entityUrl(targetSet, targetKey)),
    onSuccess,
  });
  const remove = useMutation({
    mutationFn: ({ targetSet, targetKey }: ReferenciaObjetivo) =>
      removeReference(propia(), toValue(navigation), formatKey(ENTITIES[targetSet], targetKey)),
    onSuccess,
  });
  return { add, remove };
}
