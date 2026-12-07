import { keepPreviousData, useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { httpClient } from '../../api/http';
import { addReference, crearDesdePadre, removeReference, setReference } from '../../api/references';
import type { EntitySet } from '../../api/generated/entities';
import { ENTITY_API } from '../../api/generated/entity-api';
import { getListProximosMantenimientosQueryKey } from '../../api/generated/endpoints/proximos-mantenimientos/proximos-mantenimientos';
import { ENTITIES, formatKey } from '../../entities/registry';
import type { EntityKey, EntityRecord, ODataCollection, ODataListParams } from '../../entities/types';
import { invalidateEntitySet } from '../../lib/odata';

/**
 * Hooks genericos sobre las funciones CRUD generadas (ENTITY_API).
 * Las query keys siguen el formato de orval (la URL), asi `invalidateEntitySet` invalida
 * por igual lo generado y lo generico.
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

export function useEntityList(set: EntitySet, params: ODataListParams) {
  return useQuery({
    queryKey: [`/simaveh/${set}`, params],
    queryFn: ({ signal }) => entityApi(set).list(params, undefined, signal),
    placeholderData: keepPreviousData,
  });
}

export function useEntity(set: EntitySet, key: EntityKey | undefined, params?: { $expand?: string[] }) {
  return useQuery({
    queryKey: [`/simaveh/${key === undefined ? set : entityUrl(set, key)}`, params],
    queryFn: ({ signal }) => entityApi(set).get(key!, params, undefined, signal),
    enabled: key !== undefined,
  });
}

/** Elementos de una navegacion de coleccion: GET `/simaveh/Marcas(1)/Categorias`. */
export function useNavigationCollection(set: EntitySet, key: EntityKey, navigation: string, params: ODataListParams) {
  const url = `/simaveh/${entityUrl(set, key)}/${navigation}`;
  return useQuery({
    queryKey: [url, params],
    queryFn: ({ signal }) => httpClient<ODataCollection>({ url, method: 'GET', params, signal }),
    placeholderData: keepPreviousData,
  });
}

export function useDeleteEntity(set: EntitySet) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (key: EntityKey) => entityApi(set).remove(key),
    onSuccess: () => invalidarEscritura(queryClient, [set]),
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
export function useSaveEntity(set: EntitySet) {
  const queryClient = useQueryClient();
  const definition = ENTITIES[set];
  return useMutation({
    mutationFn: async ({ key, data, references, crearDesde }: SaveEntityInput): Promise<EntityKey> => {
      let savedKey = key;
      if (key === undefined) {
        const created = crearDesde
          ? await crearDesdePadre(
              entityUrl(crearDesde.setPadre, crearDesde.clavePadre),
              crearDesde.navegacionPadre,
              data,
            )
          : await entityApi(set).create(data);
        savedKey = created[definition.key.name] as EntityKey;
      } else {
        await entityApi(set).update(key, data);
      }
      const failed: { navigation: string; error: unknown }[] = [];
      for (const ref of references) {
        try {
          await setReference(entityUrl(set, savedKey!), ref.navigation, entityUrl(ref.targetSet, ref.targetKey));
        } catch (error) {
          failed.push({ navigation: ref.navigation, error });
        }
      }
      if (failed.length) throw new ReferenceAssignmentError(savedKey!, failed);
      return savedKey!;
    },
    onSettled: async (_data, _error, variables) => {
      await invalidarEscritura(queryClient, [
        set,
        ...variables.references.map((r) => r.targetSet),
        ...(variables.crearDesde ? [variables.crearDesde.setPadre] : []),
      ]);
    },
  });
}

/** Agregar / quitar elementos de una navegacion de coleccion. */
export function useCollectionReference(set: EntitySet, key: EntityKey, navigation: string) {
  const queryClient = useQueryClient();
  const invalidate = (targetSet: EntitySet) => invalidarEscritura(queryClient, [set, targetSet]);

  const add = useMutation({
    mutationFn: ({ targetSet, targetKey }: { targetSet: EntitySet; targetKey: EntityKey }) =>
      addReference(entityUrl(set, key), navigation, entityUrl(targetSet, targetKey)),
    onSuccess: (_d, v) => invalidate(v.targetSet),
  });
  const remove = useMutation({
    mutationFn: ({ targetSet, targetKey }: { targetSet: EntitySet; targetKey: EntityKey }) =>
      removeReference(entityUrl(set, key), navigation, formatKey(ENTITIES[targetSet], targetKey)),
    onSuccess: (_d, v) => invalidate(v.targetSet),
  });
  return { add, remove };
}
