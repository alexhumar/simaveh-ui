/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { useMutation, useQuery } from '@tanstack/vue-query';
import type {
  DataTag,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationReturnType,
  UseQueryOptions,
  UseQueryReturnType,
} from '@tanstack/vue-query';

import { computed, toValue, unref } from 'vue';
import type { MaybeRefOrGetter } from 'vue';

import type {
  AceiteCollectionResponseResponse,
  EquipamientoAirbags,
  ErrorResponse,
  ErroresValidacion,
  FuenteEnergiaCollectionResponseResponse,
  GetModeloVehiculoParams,
  GrupoModelo,
  ListModeloVehiculoParams,
  ModeloVehiculo,
  ModeloVehiculoCollectionResponseResponse,
  ModelosVehiculoGetAirbagsParams,
  ModelosVehiculoGetGrupoModeloParams,
  ModelosVehiculoGetTipoFuenteEnergiaParams,
  ModelosVehiculoListAceitesRecomendadosParams,
  ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  ModelosVehiculoListRepuestosRecomendadosParams,
  PresionNeumaticoCollectionResponseResponse,
  ReferenceCreate,
  ReferenceUpdate,
  RepuestoCollectionResponseResponse,
  TipoFuenteEnergia,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from ModelosVehiculo
 */
export const listModeloVehiculo = (params?: MaybeRefOrGetter<ListModeloVehiculoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<ModeloVehiculoCollectionResponseResponse>({
    url: `/simaveh/ModelosVehiculo`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListModeloVehiculoQueryKey = (params?: MaybeRefOrGetter<ListModeloVehiculoParams>) => {
  const queryKey = ['simaveh', 'ModelosVehiculo', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listModeloVehiculo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListModeloVehiculoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListModeloVehiculoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listModeloVehiculo>>> = ({ signal }) =>
    listModeloVehiculo(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listModeloVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listModeloVehiculo>>, TError> };
};

export type ListModeloVehiculoQueryResult = NonNullable<Awaited<ReturnType<typeof listModeloVehiculo>>>;
export type ListModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from ModelosVehiculo */
export function useListModeloVehiculo<
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListModeloVehiculoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listModeloVehiculo>>, TError>;
} {
  const queryOptions = getListModeloVehiculoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listModeloVehiculo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listModeloVehiculo>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to ModelosVehiculo
 */
export const createModeloVehiculo = (modeloVehiculo: MaybeRefOrGetter<ModeloVehiculo>, signal?: AbortSignal) => {
  modeloVehiculo = toValue(modeloVehiculo);

  return httpClient<ModeloVehiculo>({
    url: `/simaveh/ModelosVehiculo`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: modeloVehiculo,
    signal,
  });
};

export const getCreateModeloVehiculoMutationKey = () => ['createModeloVehiculo'] as const;

export const getCreateModeloVehiculoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createModeloVehiculo>>,
    TError,
    CreateModeloVehiculoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createModeloVehiculo>>,
  TError,
  CreateModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateModeloVehiculoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createModeloVehiculo>>,
    CreateModeloVehiculoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createModeloVehiculo(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateModeloVehiculoMutationResult = NonNullable<Awaited<ReturnType<typeof createModeloVehiculo>>>;
export type CreateModeloVehiculoMutationBody = BodyType<ModeloVehiculo>;
export type CreateModeloVehiculoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateModeloVehiculoMutationVariables = { data: BodyType<ModeloVehiculo> };

/** @summary Add new entity to ModelosVehiculo */
export const useCreateModeloVehiculo = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createModeloVehiculo>>,
      TError,
      CreateModeloVehiculoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createModeloVehiculo>>,
  TError,
  CreateModeloVehiculoMutationVariables,
  TContext
> => {
  return useMutation(getCreateModeloVehiculoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from ModelosVehiculo by key
 */
export const getModeloVehiculo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetModeloVehiculoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ModeloVehiculo>({ url: `/simaveh/ModelosVehiculo(${id})`, method: 'GET', params, signal });
};

export const getGetModeloVehiculoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetModeloVehiculoParams>,
) => {
  const queryKey = ['simaveh', 'ModelosVehiculo(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getModeloVehiculo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetModeloVehiculoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getModeloVehiculo>>> = ({ signal }) =>
    getModeloVehiculo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getModeloVehiculo>>, TError>;
  };
};

export type GetModeloVehiculoQueryResult = NonNullable<Awaited<ReturnType<typeof getModeloVehiculo>>>;
export type GetModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from ModelosVehiculo by key */
export function useGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetModeloVehiculoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getModeloVehiculo>>, TError>;
} {
  const queryOptions = getGetModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getModeloVehiculo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getModeloVehiculo>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a ModeloVehiculo existente (todas sus propiedades).
 */
export const replaceModeloVehiculo = (
  id: MaybeRefOrGetter<number>,
  modeloVehiculo: MaybeRefOrGetter<ModeloVehiculo>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  modeloVehiculo = toValue(modeloVehiculo);

  return httpClient<void>({
    url: `/simaveh/ModelosVehiculo(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: modeloVehiculo,
    signal,
  });
};

export const getReplaceModeloVehiculoMutationKey = () => ['replaceModeloVehiculo'] as const;

export const getReplaceModeloVehiculoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceModeloVehiculo>>,
    TError,
    ReplaceModeloVehiculoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceModeloVehiculo>>,
  TError,
  ReplaceModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceModeloVehiculoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceModeloVehiculo>>,
    ReplaceModeloVehiculoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceModeloVehiculo(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceModeloVehiculoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceModeloVehiculo>>>;
export type ReplaceModeloVehiculoMutationBody = BodyType<ModeloVehiculo>;
export type ReplaceModeloVehiculoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceModeloVehiculoMutationVariables = { id: number; data: BodyType<ModeloVehiculo> };

/** @summary Reemplaza un/a ModeloVehiculo existente (todas sus propiedades). */
export const useReplaceModeloVehiculo = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceModeloVehiculo>>,
      TError,
      ReplaceModeloVehiculoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceModeloVehiculo>>,
  TError,
  ReplaceModeloVehiculoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceModeloVehiculoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from ModelosVehiculo
 */
export const deleteModeloVehiculo = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/ModelosVehiculo(${id})`, method: 'DELETE', signal });
};

export const getDeleteModeloVehiculoMutationKey = () => ['deleteModeloVehiculo'] as const;

export const getDeleteModeloVehiculoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteModeloVehiculo>>,
    TError,
    DeleteModeloVehiculoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteModeloVehiculo>>,
  TError,
  DeleteModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteModeloVehiculoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteModeloVehiculo>>,
    DeleteModeloVehiculoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteModeloVehiculo(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteModeloVehiculoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteModeloVehiculo>>>;

export type DeleteModeloVehiculoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteModeloVehiculoMutationVariables = { id: number };

/** @summary Delete entity from ModelosVehiculo */
export const useDeleteModeloVehiculo = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteModeloVehiculo>>,
      TError,
      DeleteModeloVehiculoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteModeloVehiculo>>,
  TError,
  DeleteModeloVehiculoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteModeloVehiculoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in ModelosVehiculo
 */
export const updateModeloVehiculo = (
  id: MaybeRefOrGetter<number>,
  modeloVehiculo: MaybeRefOrGetter<ModeloVehiculo>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  modeloVehiculo = toValue(modeloVehiculo);

  return httpClient<void>({
    url: `/simaveh/ModelosVehiculo(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: modeloVehiculo,
    signal,
  });
};

export const getUpdateModeloVehiculoMutationKey = () => ['updateModeloVehiculo'] as const;

export const getUpdateModeloVehiculoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateModeloVehiculo>>,
    TError,
    UpdateModeloVehiculoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateModeloVehiculo>>,
  TError,
  UpdateModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateModeloVehiculoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateModeloVehiculo>>,
    UpdateModeloVehiculoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateModeloVehiculo(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateModeloVehiculoMutationResult = NonNullable<Awaited<ReturnType<typeof updateModeloVehiculo>>>;
export type UpdateModeloVehiculoMutationBody = BodyType<ModeloVehiculo>;
export type UpdateModeloVehiculoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateModeloVehiculoMutationVariables = { id: number; data: BodyType<ModeloVehiculo> };

/** @summary Update entity in ModelosVehiculo */
export const useUpdateModeloVehiculo = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateModeloVehiculo>>,
      TError,
      UpdateModeloVehiculoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateModeloVehiculo>>,
  TError,
  UpdateModeloVehiculoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateModeloVehiculoMutationOptions(options), queryClient);
};
/**
 * @summary Get AceitesRecomendados from ModelosVehiculo
 */
export const modelosVehiculoListAceitesRecomendados = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListAceitesRecomendadosParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<AceiteCollectionResponseResponse>({
    url: `/simaveh/ModelosVehiculo(${id})/AceitesRecomendados`,
    method: 'GET',
    params,
    signal,
  });
};

export const getModelosVehiculoListAceitesRecomendadosQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListAceitesRecomendadosParams>,
) => {
  const queryKey = [
    'simaveh',
    'ModelosVehiculo(',
    id,
    ')',
    'AceitesRecomendados',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getModelosVehiculoListAceitesRecomendadosQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListAceitesRecomendadosParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getModelosVehiculoListAceitesRecomendadosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>> = ({ signal }) =>
    modelosVehiculoListAceitesRecomendados(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError>;
  };
};

export type ModelosVehiculoListAceitesRecomendadosQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>
>;
export type ModelosVehiculoListAceitesRecomendadosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get AceitesRecomendados from ModelosVehiculo */
export function useModelosVehiculoListAceitesRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListAceitesRecomendadosParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError>;
} {
  const queryOptions = getModelosVehiculoListAceitesRecomendadosQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Airbags from ModelosVehiculo
 */
export const modelosVehiculoGetAirbags = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetAirbagsParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<EquipamientoAirbags>({
    url: `/simaveh/ModelosVehiculo(${id})/Airbags`,
    method: 'GET',
    params,
    signal,
  });
};

export const getModelosVehiculoGetAirbagsQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetAirbagsParams>,
) => {
  const queryKey = ['simaveh', 'ModelosVehiculo(', id, ')', 'Airbags', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getModelosVehiculoGetAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetAirbagsParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getModelosVehiculoGetAirbagsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>> = ({ signal }) =>
    modelosVehiculoGetAirbags(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError>;
  };
};

export type ModelosVehiculoGetAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>>;
export type ModelosVehiculoGetAirbagsQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Airbags from ModelosVehiculo */
export function useModelosVehiculoGetAirbags<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetAirbagsParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError>;
} {
  const queryOptions = getModelosVehiculoGetAirbagsQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
    TError
  >;

  return query;
}

/**
 * @summary Get FuentesEnergiaRecomendadas from ModelosVehiculo
 */
export const modelosVehiculoListFuentesEnergiaRecomendadas = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListFuentesEnergiaRecomendadasParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<FuenteEnergiaCollectionResponseResponse>({
    url: `/simaveh/ModelosVehiculo(${id})/FuentesEnergiaRecomendadas`,
    method: 'GET',
    params,
    signal,
  });
};

export const getModelosVehiculoListFuentesEnergiaRecomendadasQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListFuentesEnergiaRecomendadasParams>,
) => {
  const queryKey = [
    'simaveh',
    'ModelosVehiculo(',
    id,
    ')',
    'FuentesEnergiaRecomendadas',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getModelosVehiculoListFuentesEnergiaRecomendadasQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListFuentesEnergiaRecomendadasParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getModelosVehiculoListFuentesEnergiaRecomendadasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>> = ({
    signal,
  }) => modelosVehiculoListFuentesEnergiaRecomendadas(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError>;
  };
};

export type ModelosVehiculoListFuentesEnergiaRecomendadasQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>
>;
export type ModelosVehiculoListFuentesEnergiaRecomendadasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get FuentesEnergiaRecomendadas from ModelosVehiculo */
export function useModelosVehiculoListFuentesEnergiaRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListFuentesEnergiaRecomendadasParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError>;
} {
  const queryOptions = getModelosVehiculoListFuentesEnergiaRecomendadasQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
    TError
  >;

  return query;
}

/**
 * @summary Get GrupoModelo from ModelosVehiculo
 */
export const modelosVehiculoGetGrupoModelo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetGrupoModeloParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<GrupoModelo>({ url: `/simaveh/ModelosVehiculo(${id})/GrupoModelo`, method: 'GET', params, signal });
};

export const getModelosVehiculoGetGrupoModeloQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetGrupoModeloParams>,
) => {
  const queryKey = ['simaveh', 'ModelosVehiculo(', id, ')', 'GrupoModelo', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getModelosVehiculoGetGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetGrupoModeloParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getModelosVehiculoGetGrupoModeloQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>> = ({ signal }) =>
    modelosVehiculoGetGrupoModelo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError>;
  };
};

export type ModelosVehiculoGetGrupoModeloQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>
>;
export type ModelosVehiculoGetGrupoModeloQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get GrupoModelo from ModelosVehiculo */
export function useModelosVehiculoGetGrupoModelo<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetGrupoModeloParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError>;
} {
  const queryOptions = getModelosVehiculoGetGrupoModeloQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
    TError
  >;

  return query;
}

/**
 * @summary Get PresionesNeumaticoRecomendadas from ModelosVehiculo
 */
export const modelosVehiculoListPresionesNeumaticoRecomendadas = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListPresionesNeumaticoRecomendadasParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<PresionNeumaticoCollectionResponseResponse>({
    url: `/simaveh/ModelosVehiculo(${id})/PresionesNeumaticoRecomendadas`,
    method: 'GET',
    params,
    signal,
  });
};

export const getModelosVehiculoListPresionesNeumaticoRecomendadasQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListPresionesNeumaticoRecomendadasParams>,
) => {
  const queryKey = [
    'simaveh',
    'ModelosVehiculo(',
    id,
    ')',
    'PresionesNeumaticoRecomendadas',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getModelosVehiculoListPresionesNeumaticoRecomendadasQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListPresionesNeumaticoRecomendadasParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getModelosVehiculoListPresionesNeumaticoRecomendadasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>> = ({
    signal,
  }) => modelosVehiculoListPresionesNeumaticoRecomendadas(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError>;
  };
};

export type ModelosVehiculoListPresionesNeumaticoRecomendadasQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>
>;
export type ModelosVehiculoListPresionesNeumaticoRecomendadasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get PresionesNeumaticoRecomendadas from ModelosVehiculo */
export function useModelosVehiculoListPresionesNeumaticoRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListPresionesNeumaticoRecomendadasParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError>;
} {
  const queryOptions = getModelosVehiculoListPresionesNeumaticoRecomendadasQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
    TError
  >;

  return query;
}

/**
 * @summary Get RepuestosRecomendados from ModelosVehiculo
 */
export const modelosVehiculoListRepuestosRecomendados = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListRepuestosRecomendadosParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<RepuestoCollectionResponseResponse>({
    url: `/simaveh/ModelosVehiculo(${id})/RepuestosRecomendados`,
    method: 'GET',
    params,
    signal,
  });
};

export const getModelosVehiculoListRepuestosRecomendadosQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListRepuestosRecomendadosParams>,
) => {
  const queryKey = [
    'simaveh',
    'ModelosVehiculo(',
    id,
    ')',
    'RepuestosRecomendados',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getModelosVehiculoListRepuestosRecomendadosQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListRepuestosRecomendadosParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getModelosVehiculoListRepuestosRecomendadosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>> = ({ signal }) =>
    modelosVehiculoListRepuestosRecomendados(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError>;
  };
};

export type ModelosVehiculoListRepuestosRecomendadosQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>
>;
export type ModelosVehiculoListRepuestosRecomendadosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RepuestosRecomendados from ModelosVehiculo */
export function useModelosVehiculoListRepuestosRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoListRepuestosRecomendadosParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError>;
} {
  const queryOptions = getModelosVehiculoListRepuestosRecomendadosQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
    TError
  >;

  return query;
}

/**
 * @summary Get TipoFuenteEnergia from ModelosVehiculo
 */
export const modelosVehiculoGetTipoFuenteEnergia = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetTipoFuenteEnergiaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TipoFuenteEnergia>({
    url: `/simaveh/ModelosVehiculo(${id})/TipoFuenteEnergia`,
    method: 'GET',
    params,
    signal,
  });
};

export const getModelosVehiculoGetTipoFuenteEnergiaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetTipoFuenteEnergiaParams>,
) => {
  const queryKey = ['simaveh', 'ModelosVehiculo(', id, ')', 'TipoFuenteEnergia', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getModelosVehiculoGetTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetTipoFuenteEnergiaParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getModelosVehiculoGetTipoFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>> = ({ signal }) =>
    modelosVehiculoGetTipoFuenteEnergia(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError>;
  };
};

export type ModelosVehiculoGetTipoFuenteEnergiaQueryResult = NonNullable<
  Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>
>;
export type ModelosVehiculoGetTipoFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get TipoFuenteEnergia from ModelosVehiculo */
export function useModelosVehiculoGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ModelosVehiculoGetTipoFuenteEnergiaParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError>;
} {
  const queryOptions = getModelosVehiculoGetTipoFuenteEnergiaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de ModeloVehiculo.
 */
export const modelosVehiculoDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados'
  >,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getModelosVehiculoDeleteRefMutationKey = () => ['modelosVehiculoDeleteRef'] as const;

export const getModelosVehiculoDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
    TError,
    ModelosVehiculoDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
  TError,
  ModelosVehiculoDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
    ModelosVehiculoDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return modelosVehiculoDeleteRef(id, navigationProperty, idRelacionado);
  };

  return { mutationFn, ...mutationOptions };
};

export type ModelosVehiculoDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>>;

export type ModelosVehiculoDeleteRefMutationError = ErrorType<void>;
export type ModelosVehiculoDeleteRefMutationVariables = {
  id: number;
  navigationProperty:
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de ModeloVehiculo. */
export const useModelosVehiculoDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
      TError,
      ModelosVehiculoDeleteRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
  TError,
  ModelosVehiculoDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getModelosVehiculoDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de ModeloVehiculo.
 */
export const modelosVehiculoUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Airbags' | 'GrupoModelo' | 'TipoFuenteEnergia'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getModelosVehiculoUpdateRefMutationKey = () => ['modelosVehiculoUpdateRef'] as const;

export const getModelosVehiculoUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
    TError,
    ModelosVehiculoUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
  TError,
  ModelosVehiculoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
    ModelosVehiculoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return modelosVehiculoUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ModelosVehiculoUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>>;
export type ModelosVehiculoUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type ModelosVehiculoUpdateRefMutationError = ErrorType<void>;
export type ModelosVehiculoUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Airbags' | 'GrupoModelo' | 'TipoFuenteEnergia';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de ModeloVehiculo. */
export const useModelosVehiculoUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
      TError,
      ModelosVehiculoUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
  TError,
  ModelosVehiculoUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getModelosVehiculoUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de ModeloVehiculo.
 */
export const modelosVehiculoCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados'
  >,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getModelosVehiculoCreateRefMutationKey = () => ['modelosVehiculoCreateRef'] as const;

export const getModelosVehiculoCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
    TError,
    ModelosVehiculoCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
  TError,
  ModelosVehiculoCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
    ModelosVehiculoCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return modelosVehiculoCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ModelosVehiculoCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoCreateRef>>>;
export type ModelosVehiculoCreateRefMutationBody = BodyType<ReferenceCreate>;
export type ModelosVehiculoCreateRefMutationError = ErrorType<void>;
export type ModelosVehiculoCreateRefMutationVariables = {
  id: number;
  navigationProperty:
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de ModeloVehiculo. */
export const useModelosVehiculoCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
      TError,
      ModelosVehiculoCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
  TError,
  ModelosVehiculoCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getModelosVehiculoCreateRefMutationOptions(options), queryClient);
};
