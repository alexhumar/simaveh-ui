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
  ErrorResponse,
  ErroresValidacion,
  GetPeriodicidadMantenimientoParams,
  ListPeriodicidadMantenimientoParams,
  ModeloVehiculo,
  PeriodicidadMantenimiento,
  PeriodicidadMantenimientoCollectionResponseResponse,
  PeriodicidadesMantenimientoGetModeloVehiculoParams,
  PeriodicidadesMantenimientoGetRepuestoParams,
  ReferenceUpdate,
  Repuesto,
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
 * @summary Get entities from PeriodicidadesMantenimiento
 */
export const listPeriodicidadMantenimiento = (
  params?: ListPeriodicidadMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PeriodicidadMantenimientoCollectionResponseResponse>(
    { url: `/simaveh/PeriodicidadesMantenimiento`, method: 'GET', params, signal },
    options,
  );
};

export const getListPeriodicidadMantenimientoQueryKey = (params?: ListPeriodicidadMantenimientoParams) => {
  return [`/simaveh/PeriodicidadesMantenimiento`, ...(params ? [params] : [])] as const;
};

export const getListPeriodicidadMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPeriodicidadMantenimientoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>> = ({ signal }) =>
    listPeriodicidadMantenimiento(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListPeriodicidadMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>
>;
export type ListPeriodicidadMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from PeriodicidadesMantenimiento */
export function useListPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListPeriodicidadMantenimientoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from PeriodicidadesMantenimiento */
export function useListPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from PeriodicidadesMantenimiento */
export function useListPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from PeriodicidadesMantenimiento */
export function useListPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListPeriodicidadMantenimientoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to PeriodicidadesMantenimiento
 */
export const createPeriodicidadMantenimiento = (
  periodicidadMantenimiento: BodyType<PeriodicidadMantenimiento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PeriodicidadMantenimiento>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: periodicidadMantenimiento,
      signal,
    },
    options,
  );
};

export const getCreatePeriodicidadMantenimientoMutationKey = () => ['createPeriodicidadMantenimiento'] as const;

export const getCreatePeriodicidadMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
    TError,
    CreatePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
  TError,
  CreatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getCreatePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
    CreatePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createPeriodicidadMantenimiento(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>
>;
export type CreatePeriodicidadMantenimientoMutationBody = BodyType<PeriodicidadMantenimiento>;
export type CreatePeriodicidadMantenimientoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePeriodicidadMantenimientoMutationVariables = { data: BodyType<PeriodicidadMantenimiento> };

/** @summary Add new entity to PeriodicidadesMantenimiento */
export const useCreatePeriodicidadMantenimiento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
      TError,
      CreatePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
  TError,
  CreatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getCreatePeriodicidadMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from PeriodicidadesMantenimiento by key
 */
export const getPeriodicidadMantenimiento = (
  id: number,
  params?: GetPeriodicidadMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PeriodicidadMantenimiento>(
    { url: `/simaveh/PeriodicidadesMantenimiento(${id})`, method: 'GET', params, signal },
    options,
  );
};

export const getGetPeriodicidadMantenimientoQueryKey = (id: number, params?: GetPeriodicidadMantenimientoParams) => {
  return [`/simaveh/PeriodicidadesMantenimiento(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPeriodicidadMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPeriodicidadMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>> = ({ signal }) =>
    getPeriodicidadMantenimiento(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetPeriodicidadMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>
>;
export type GetPeriodicidadMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from PeriodicidadesMantenimiento by key */
export function useGetPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetPeriodicidadMantenimientoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from PeriodicidadesMantenimiento by key */
export function useGetPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from PeriodicidadesMantenimiento by key */
export function useGetPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from PeriodicidadesMantenimiento by key */
export function useGetPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPeriodicidadMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetPeriodicidadMantenimientoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a PeriodicidadMantenimiento existente (todas sus propiedades).
 */
export const replacePeriodicidadMantenimiento = (
  id: number,
  periodicidadMantenimiento: BodyType<PeriodicidadMantenimiento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: periodicidadMantenimiento,
      signal,
    },
    options,
  );
};

export const getReplacePeriodicidadMantenimientoMutationKey = () => ['replacePeriodicidadMantenimiento'] as const;

export const getReplacePeriodicidadMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
    TError,
    ReplacePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
  TError,
  ReplacePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
    ReplacePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replacePeriodicidadMantenimiento(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>
>;
export type ReplacePeriodicidadMantenimientoMutationBody = BodyType<PeriodicidadMantenimiento>;
export type ReplacePeriodicidadMantenimientoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePeriodicidadMantenimientoMutationVariables = {
  id: number;
  data: BodyType<PeriodicidadMantenimiento>;
};

/** @summary Reemplaza un/a PeriodicidadMantenimiento existente (todas sus propiedades). */
export const useReplacePeriodicidadMantenimiento = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
      TError,
      ReplacePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
  TError,
  ReplacePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getReplacePeriodicidadMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from PeriodicidadesMantenimiento
 */
export const deletePeriodicidadMantenimiento = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/PeriodicidadesMantenimiento(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePeriodicidadMantenimientoMutationKey = () => ['deletePeriodicidadMantenimiento'] as const;

export const getDeletePeriodicidadMantenimientoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
    TError,
    DeletePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
  TError,
  DeletePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getDeletePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
    DeletePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deletePeriodicidadMantenimiento(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>
>;

export type DeletePeriodicidadMantenimientoMutationError = ErrorType<void | ErrorResponse>;
export type DeletePeriodicidadMantenimientoMutationVariables = { id: number };

/** @summary Delete entity from PeriodicidadesMantenimiento */
export const useDeletePeriodicidadMantenimiento = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
      TError,
      DeletePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
  TError,
  DeletePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getDeletePeriodicidadMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in PeriodicidadesMantenimiento
 */
export const updatePeriodicidadMantenimiento = (
  id: number,
  periodicidadMantenimiento: BodyType<PeriodicidadMantenimiento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: periodicidadMantenimiento,
      signal,
    },
    options,
  );
};

export const getUpdatePeriodicidadMantenimientoMutationKey = () => ['updatePeriodicidadMantenimiento'] as const;

export const getUpdatePeriodicidadMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
    TError,
    UpdatePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
  TError,
  UpdatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdatePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
    UpdatePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updatePeriodicidadMantenimiento(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>
>;
export type UpdatePeriodicidadMantenimientoMutationBody = BodyType<PeriodicidadMantenimiento>;
export type UpdatePeriodicidadMantenimientoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePeriodicidadMantenimientoMutationVariables = {
  id: number;
  data: BodyType<PeriodicidadMantenimiento>;
};

/** @summary Update entity in PeriodicidadesMantenimiento */
export const useUpdatePeriodicidadMantenimiento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
      TError,
      UpdatePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
  TError,
  UpdatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getUpdatePeriodicidadMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Get ModeloVehiculo from PeriodicidadesMantenimiento
 */
export const periodicidadesMantenimientoGetModeloVehiculo = (
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculo>(
    { url: `/simaveh/PeriodicidadesMantenimiento(${id})/ModeloVehiculo`, method: 'GET', params, signal },
    options,
  );
};

export const getPeriodicidadesMantenimientoGetModeloVehiculoQueryKey = (
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
) => {
  return [`/simaveh/PeriodicidadesMantenimiento(${id})/ModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getPeriodicidadesMantenimientoGetModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPeriodicidadesMantenimientoGetModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>> = ({
    signal,
  }) => periodicidadesMantenimientoGetModeloVehiculo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type PeriodicidadesMantenimientoGetModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>
>;
export type PeriodicidadesMantenimientoGetModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get ModeloVehiculo from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | PeriodicidadesMantenimientoGetModeloVehiculoParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ModeloVehiculo from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ModeloVehiculo from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ModeloVehiculo from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PeriodicidadesMantenimientoGetModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getPeriodicidadesMantenimientoGetModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Repuesto from PeriodicidadesMantenimiento
 */
export const periodicidadesMantenimientoGetRepuesto = (
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Repuesto>(
    { url: `/simaveh/PeriodicidadesMantenimiento(${id})/Repuesto`, method: 'GET', params, signal },
    options,
  );
};

export const getPeriodicidadesMantenimientoGetRepuestoQueryKey = (
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
) => {
  return [`/simaveh/PeriodicidadesMantenimiento(${id})/Repuesto`, ...(params ? [params] : [])] as const;
};

export const getPeriodicidadesMantenimientoGetRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPeriodicidadesMantenimientoGetRepuestoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>> = ({ signal }) =>
    periodicidadesMantenimientoGetRepuesto(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type PeriodicidadesMantenimientoGetRepuestoQueryResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>
>;
export type PeriodicidadesMantenimientoGetRepuestoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Repuesto from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetRepuesto<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | PeriodicidadesMantenimientoGetRepuestoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
          TError,
          Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Repuesto from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetRepuesto<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
          TError,
          Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Repuesto from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetRepuesto<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Repuesto from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetRepuesto<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PeriodicidadesMantenimientoGetRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getPeriodicidadesMantenimientoGetRepuestoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de PeriodicidadMantenimiento.
 */
export const periodicidadesMantenimientoUpdateRef = (
  id: number,
  navigationProperty: 'ModeloVehiculo' | 'Repuesto',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PeriodicidadesMantenimiento(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getPeriodicidadesMantenimientoUpdateRefMutationKey = () =>
  ['periodicidadesMantenimientoUpdateRef'] as const;

export const getPeriodicidadesMantenimientoUpdateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
    TError,
    PeriodicidadesMantenimientoUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
  TError,
  PeriodicidadesMantenimientoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPeriodicidadesMantenimientoUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
    PeriodicidadesMantenimientoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return periodicidadesMantenimientoUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type PeriodicidadesMantenimientoUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>
>;
export type PeriodicidadesMantenimientoUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type PeriodicidadesMantenimientoUpdateRefMutationError = ErrorType<void>;
export type PeriodicidadesMantenimientoUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'ModeloVehiculo' | 'Repuesto';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de PeriodicidadMantenimiento. */
export const usePeriodicidadesMantenimientoUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
      TError,
      PeriodicidadesMantenimientoUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
  TError,
  PeriodicidadesMantenimientoUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getPeriodicidadesMantenimientoUpdateRefMutationOptions(options), queryClient);
};
