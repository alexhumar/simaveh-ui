/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { useMutation, useQuery } from '@tanstack/react-query';
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query';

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

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

const withQueryKey = <T extends object, K>(query: T, queryKey: K): T & { queryKey: K } => {
  const result = { queryKey } as T & { queryKey: K };
  for (const key of Object.keys(query)) {
    // The explicit queryKey always wins, matching the previous
    // `{ ...query, queryKey }` spread where it was set last.
    if (key === 'queryKey') continue;
    Object.defineProperty(result, key, {
      enumerable: true,
      configurable: true,
      get: () => (query as Record<string, unknown>)[key],
    });
  }
  return result;
};

/**
 * @summary Get entities from ModelosVehiculo
 */
export const listModeloVehiculo = (
  params?: ListModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    { url: `/simaveh/ModelosVehiculo`, method: 'GET', params, signal },
    options,
  );
};

export const getListModeloVehiculoQueryKey = (params?: ListModeloVehiculoParams) => {
  return [`/simaveh/ModelosVehiculo`, ...(params ? [params] : [])] as const;
};

export const getListModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListModeloVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListModeloVehiculoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listModeloVehiculo>>> = ({ signal }) =>
    listModeloVehiculo(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listModeloVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListModeloVehiculoQueryResult = NonNullable<Awaited<ReturnType<typeof listModeloVehiculo>>>;
export type ListModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from ModelosVehiculo */
export function useListModeloVehiculo<
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListModeloVehiculoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof listModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from ModelosVehiculo */
export function useListModeloVehiculo<
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListModeloVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof listModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from ModelosVehiculo */
export function useListModeloVehiculo<
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListModeloVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from ModelosVehiculo */
export function useListModeloVehiculo<
  TData = Awaited<ReturnType<typeof listModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListModeloVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listModeloVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListModeloVehiculoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to ModelosVehiculo
 */
export const createModeloVehiculo = (
  modeloVehiculo: BodyType<ModeloVehiculo>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculo>(
    {
      url: `/simaveh/ModelosVehiculo`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: modeloVehiculo,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createModeloVehiculo>>,
  TError,
  CreateModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateModeloVehiculoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createModeloVehiculo>>,
    CreateModeloVehiculoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createModeloVehiculo(data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  params?: GetModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculo>({ url: `/simaveh/ModelosVehiculo(${id})`, method: 'GET', params, signal }, options);
};

export const getGetModeloVehiculoQueryKey = (id: number, params?: GetModeloVehiculoParams) => {
  return [`/simaveh/ModelosVehiculo(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetModeloVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getModeloVehiculo>>> = ({ signal }) =>
    getModeloVehiculo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getModeloVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetModeloVehiculoQueryResult = NonNullable<Awaited<ReturnType<typeof getModeloVehiculo>>>;
export type GetModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from ModelosVehiculo by key */
export function useGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetModeloVehiculoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof getModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from ModelosVehiculo by key */
export function useGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetModeloVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof getModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from ModelosVehiculo by key */
export function useGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetModeloVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from ModelosVehiculo by key */
export function useGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof getModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetModeloVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getModeloVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a ModeloVehiculo existente (todas sus propiedades).
 */
export const replaceModeloVehiculo = (
  id: number,
  modeloVehiculo: BodyType<ModeloVehiculo>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ModelosVehiculo(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: modeloVehiculo,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceModeloVehiculo>>,
  TError,
  ReplaceModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceModeloVehiculoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceModeloVehiculo>>,
    ReplaceModeloVehiculoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceModeloVehiculo(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
export const deleteModeloVehiculo = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/ModelosVehiculo(${id})`, method: 'DELETE', signal }, options);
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteModeloVehiculo>>,
  TError,
  DeleteModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteModeloVehiculoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteModeloVehiculo>>,
    DeleteModeloVehiculoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteModeloVehiculo(id, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  modeloVehiculo: BodyType<ModeloVehiculo>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ModelosVehiculo(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: modeloVehiculo,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateModeloVehiculo>>,
  TError,
  UpdateModeloVehiculoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateModeloVehiculoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateModeloVehiculo>>,
    UpdateModeloVehiculoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateModeloVehiculo(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<AceiteCollectionResponseResponse>(
    { url: `/simaveh/ModelosVehiculo(${id})/AceitesRecomendados`, method: 'GET', params, signal },
    options,
  );
};

export const getModelosVehiculoListAceitesRecomendadosQueryKey = (
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/AceitesRecomendados`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoListAceitesRecomendadosQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoListAceitesRecomendadosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>> = ({ signal }) =>
    modelosVehiculoListAceitesRecomendados(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  id: number,
  params: undefined | ModelosVehiculoListAceitesRecomendadosParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get AceitesRecomendados from ModelosVehiculo */
export function useModelosVehiculoListAceitesRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get AceitesRecomendados from ModelosVehiculo */
export function useModelosVehiculoListAceitesRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get AceitesRecomendados from ModelosVehiculo */
export function useModelosVehiculoListAceitesRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListAceitesRecomendadosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListAceitesRecomendados>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getModelosVehiculoListAceitesRecomendadosQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Airbags from ModelosVehiculo
 */
export const modelosVehiculoGetAirbags = (
  id: number,
  params?: ModelosVehiculoGetAirbagsParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EquipamientoAirbags>(
    { url: `/simaveh/ModelosVehiculo(${id})/Airbags`, method: 'GET', params, signal },
    options,
  );
};

export const getModelosVehiculoGetAirbagsQueryKey = (id: number, params?: ModelosVehiculoGetAirbagsParams) => {
  return [`/simaveh/ModelosVehiculo(${id})/Airbags`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoGetAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoGetAirbagsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>> = ({ signal }) =>
    modelosVehiculoGetAirbags(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ModelosVehiculoGetAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>>;
export type ModelosVehiculoGetAirbagsQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Airbags from ModelosVehiculo */
export function useModelosVehiculoGetAirbags<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | ModelosVehiculoGetAirbagsParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Airbags from ModelosVehiculo */
export function useModelosVehiculoGetAirbags<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Airbags from ModelosVehiculo */
export function useModelosVehiculoGetAirbags<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Airbags from ModelosVehiculo */
export function useModelosVehiculoGetAirbags<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getModelosVehiculoGetAirbagsQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get FuentesEnergiaRecomendadas from ModelosVehiculo
 */
export const modelosVehiculoListFuentesEnergiaRecomendadas = (
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FuenteEnergiaCollectionResponseResponse>(
    { url: `/simaveh/ModelosVehiculo(${id})/FuentesEnergiaRecomendadas`, method: 'GET', params, signal },
    options,
  );
};

export const getModelosVehiculoListFuentesEnergiaRecomendadasQueryKey = (
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/FuentesEnergiaRecomendadas`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoListFuentesEnergiaRecomendadasQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoListFuentesEnergiaRecomendadasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>> = ({
    signal,
  }) => modelosVehiculoListFuentesEnergiaRecomendadas(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  id: number,
  params: undefined | ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get FuentesEnergiaRecomendadas from ModelosVehiculo */
export function useModelosVehiculoListFuentesEnergiaRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get FuentesEnergiaRecomendadas from ModelosVehiculo */
export function useModelosVehiculoListFuentesEnergiaRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get FuentesEnergiaRecomendadas from ModelosVehiculo */
export function useModelosVehiculoListFuentesEnergiaRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListFuentesEnergiaRecomendadasParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListFuentesEnergiaRecomendadas>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getModelosVehiculoListFuentesEnergiaRecomendadasQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get GrupoModelo from ModelosVehiculo
 */
export const modelosVehiculoGetGrupoModelo = (
  id: number,
  params?: ModelosVehiculoGetGrupoModeloParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<GrupoModelo>(
    { url: `/simaveh/ModelosVehiculo(${id})/GrupoModelo`, method: 'GET', params, signal },
    options,
  );
};

export const getModelosVehiculoGetGrupoModeloQueryKey = (id: number, params?: ModelosVehiculoGetGrupoModeloParams) => {
  return [`/simaveh/ModelosVehiculo(${id})/GrupoModelo`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoGetGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoGetGrupoModeloQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>> = ({ signal }) =>
    modelosVehiculoGetGrupoModelo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  id: number,
  params: undefined | ModelosVehiculoGetGrupoModeloParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get GrupoModelo from ModelosVehiculo */
export function useModelosVehiculoGetGrupoModelo<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get GrupoModelo from ModelosVehiculo */
export function useModelosVehiculoGetGrupoModelo<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get GrupoModelo from ModelosVehiculo */
export function useModelosVehiculoGetGrupoModelo<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getModelosVehiculoGetGrupoModeloQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get PresionesNeumaticoRecomendadas from ModelosVehiculo
 */
export const modelosVehiculoListPresionesNeumaticoRecomendadas = (
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PresionNeumaticoCollectionResponseResponse>(
    { url: `/simaveh/ModelosVehiculo(${id})/PresionesNeumaticoRecomendadas`, method: 'GET', params, signal },
    options,
  );
};

export const getModelosVehiculoListPresionesNeumaticoRecomendadasQueryKey = (
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/PresionesNeumaticoRecomendadas`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoListPresionesNeumaticoRecomendadasQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoListPresionesNeumaticoRecomendadasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>> = ({
    signal,
  }) => modelosVehiculoListPresionesNeumaticoRecomendadas(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  id: number,
  params: undefined | ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get PresionesNeumaticoRecomendadas from ModelosVehiculo */
export function useModelosVehiculoListPresionesNeumaticoRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get PresionesNeumaticoRecomendadas from ModelosVehiculo */
export function useModelosVehiculoListPresionesNeumaticoRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get PresionesNeumaticoRecomendadas from ModelosVehiculo */
export function useModelosVehiculoListPresionesNeumaticoRecomendadas<
  TData = Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListPresionesNeumaticoRecomendadasParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListPresionesNeumaticoRecomendadas>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getModelosVehiculoListPresionesNeumaticoRecomendadasQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get RepuestosRecomendados from ModelosVehiculo
 */
export const modelosVehiculoListRepuestosRecomendados = (
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RepuestoCollectionResponseResponse>(
    { url: `/simaveh/ModelosVehiculo(${id})/RepuestosRecomendados`, method: 'GET', params, signal },
    options,
  );
};

export const getModelosVehiculoListRepuestosRecomendadosQueryKey = (
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/RepuestosRecomendados`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoListRepuestosRecomendadosQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoListRepuestosRecomendadosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>> = ({ signal }) =>
    modelosVehiculoListRepuestosRecomendados(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  id: number,
  params: undefined | ModelosVehiculoListRepuestosRecomendadosParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RepuestosRecomendados from ModelosVehiculo */
export function useModelosVehiculoListRepuestosRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RepuestosRecomendados from ModelosVehiculo */
export function useModelosVehiculoListRepuestosRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RepuestosRecomendados from ModelosVehiculo */
export function useModelosVehiculoListRepuestosRecomendados<
  TData = Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoListRepuestosRecomendadosParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoListRepuestosRecomendados>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getModelosVehiculoListRepuestosRecomendadosQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get TipoFuenteEnergia from ModelosVehiculo
 */
export const modelosVehiculoGetTipoFuenteEnergia = (
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoFuenteEnergia>(
    { url: `/simaveh/ModelosVehiculo(${id})/TipoFuenteEnergia`, method: 'GET', params, signal },
    options,
  );
};

export const getModelosVehiculoGetTipoFuenteEnergiaQueryKey = (
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
) => {
  return [`/simaveh/ModelosVehiculo(${id})/TipoFuenteEnergia`, ...(params ? [params] : [])] as const;
};

export const getModelosVehiculoGetTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getModelosVehiculoGetTipoFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>> = ({ signal }) =>
    modelosVehiculoGetTipoFuenteEnergia(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  id: number,
  params: undefined | ModelosVehiculoGetTipoFuenteEnergiaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoFuenteEnergia from ModelosVehiculo */
export function useModelosVehiculoGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoFuenteEnergia from ModelosVehiculo */
export function useModelosVehiculoGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoFuenteEnergia from ModelosVehiculo */
export function useModelosVehiculoGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ModelosVehiculoGetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof modelosVehiculoGetTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getModelosVehiculoGetTipoFuenteEnergiaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de ModeloVehiculo.
 */
export const modelosVehiculoDeleteRef = (
  id: number,
  navigationProperty:
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getModelosVehiculoDeleteRefMutationKey = () => ['modelosVehiculoDeleteRef'] as const;

export const getModelosVehiculoDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
    TError,
    ModelosVehiculoDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
  TError,
  ModelosVehiculoDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoDeleteRef>>,
    ModelosVehiculoDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return modelosVehiculoDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  navigationProperty: 'Airbags' | 'GrupoModelo' | 'TipoFuenteEnergia',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getModelosVehiculoUpdateRefMutationKey = () => ['modelosVehiculoUpdateRef'] as const;

export const getModelosVehiculoUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
    TError,
    ModelosVehiculoUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
  TError,
  ModelosVehiculoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoUpdateRef>>,
    ModelosVehiculoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return modelosVehiculoUpdateRef(id, navigationProperty, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  navigationProperty:
    'AceitesRecomendados' | 'FuentesEnergiaRecomendadas' | 'PresionesNeumaticoRecomendadas' | 'RepuestosRecomendados',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ModelosVehiculo(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getModelosVehiculoCreateRefMutationKey = () => ['modelosVehiculoCreateRef'] as const;

export const getModelosVehiculoCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
    TError,
    ModelosVehiculoCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
  TError,
  ModelosVehiculoCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getModelosVehiculoCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
    ModelosVehiculoCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return modelosVehiculoCreateRef(id, navigationProperty, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof modelosVehiculoCreateRef>>,
  TError,
  ModelosVehiculoCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getModelosVehiculoCreateRefMutationOptions(options), queryClient);
};
