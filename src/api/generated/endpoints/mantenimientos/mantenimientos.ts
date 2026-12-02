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
  GetMantenimientoParams,
  ListMantenimientoParams,
  Mantenimiento,
  MantenimientoCollectionResponseResponse,
  MantenimientosGetMonedaMontoRecambioParams,
  MantenimientosGetRecambioParams,
  MantenimientosGetReparadorParams,
  MantenimientosGetServicioReparadorParams,
  Moneda,
  Recambio,
  ReferenceUpdate,
  Reparador,
  ServicioReparador,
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
 * @summary Get entities from Mantenimientos
 */
export const listMantenimiento = (
  params?: ListMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MantenimientoCollectionResponseResponse>(
    { url: `/simaveh/Mantenimientos`, method: 'GET', params, signal },
    options,
  );
};

export const getListMantenimientoQueryKey = (params?: ListMantenimientoParams) => {
  return [`/simaveh/Mantenimientos`, ...(params ? [params] : [])] as const;
};

export const getListMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListMantenimientoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMantenimiento>>> = ({ signal }) =>
    listMantenimiento(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listMantenimiento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListMantenimientoQueryResult = NonNullable<Awaited<ReturnType<typeof listMantenimiento>>>;
export type ListMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Mantenimientos */
export function useListMantenimiento<
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListMantenimientoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof listMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Mantenimientos */
export function useListMantenimiento<
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof listMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Mantenimientos */
export function useListMantenimiento<
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Mantenimientos */
export function useListMantenimiento<
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListMantenimientoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Mantenimientos
 */
export const createMantenimiento = (
  mantenimiento: BodyType<Mantenimiento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Mantenimiento>(
    {
      url: `/simaveh/Mantenimientos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: mantenimiento,
      signal,
    },
    options,
  );
};

export const getCreateMantenimientoMutationKey = () => ['createMantenimiento'] as const;

export const getCreateMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createMantenimiento>>,
    TError,
    CreateMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createMantenimiento>>,
  TError,
  CreateMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createMantenimiento>>,
    CreateMantenimientoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createMantenimiento(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof createMantenimiento>>>;
export type CreateMantenimientoMutationBody = BodyType<Mantenimiento>;
export type CreateMantenimientoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateMantenimientoMutationVariables = { data: BodyType<Mantenimiento> };

/** @summary Add new entity to Mantenimientos */
export const useCreateMantenimiento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createMantenimiento>>,
      TError,
      CreateMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createMantenimiento>>,
  TError,
  CreateMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getCreateMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Mantenimientos by key
 */
export const getMantenimiento = (
  id: number,
  params?: GetMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Mantenimiento>({ url: `/simaveh/Mantenimientos(${id})`, method: 'GET', params, signal }, options);
};

export const getGetMantenimientoQueryKey = (id: number, params?: GetMantenimientoParams) => {
  return [`/simaveh/Mantenimientos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMantenimiento>>> = ({ signal }) =>
    getMantenimiento(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getMantenimiento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetMantenimientoQueryResult = NonNullable<Awaited<ReturnType<typeof getMantenimiento>>>;
export type GetMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Mantenimientos by key */
export function useGetMantenimiento<
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetMantenimientoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof getMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Mantenimientos by key */
export function useGetMantenimiento<
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof getMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Mantenimientos by key */
export function useGetMantenimiento<
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Mantenimientos by key */
export function useGetMantenimiento<
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetMantenimientoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Mantenimiento existente (todas sus propiedades).
 */
export const replaceMantenimiento = (
  id: number,
  mantenimiento: BodyType<Mantenimiento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Mantenimientos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: mantenimiento,
      signal,
    },
    options,
  );
};

export const getReplaceMantenimientoMutationKey = () => ['replaceMantenimiento'] as const;

export const getReplaceMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceMantenimiento>>,
    TError,
    ReplaceMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceMantenimiento>>,
  TError,
  ReplaceMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceMantenimiento>>,
    ReplaceMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceMantenimiento(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceMantenimiento>>>;
export type ReplaceMantenimientoMutationBody = BodyType<Mantenimiento>;
export type ReplaceMantenimientoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceMantenimientoMutationVariables = { id: number; data: BodyType<Mantenimiento> };

/** @summary Reemplaza un/a Mantenimiento existente (todas sus propiedades). */
export const useReplaceMantenimiento = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceMantenimiento>>,
      TError,
      ReplaceMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceMantenimiento>>,
  TError,
  ReplaceMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Mantenimientos
 */
export const deleteMantenimiento = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Mantenimientos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteMantenimientoMutationKey = () => ['deleteMantenimiento'] as const;

export const getDeleteMantenimientoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteMantenimiento>>,
    TError,
    DeleteMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteMantenimiento>>,
  TError,
  DeleteMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteMantenimiento>>,
    DeleteMantenimientoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteMantenimiento(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMantenimiento>>>;

export type DeleteMantenimientoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteMantenimientoMutationVariables = { id: number };

/** @summary Delete entity from Mantenimientos */
export const useDeleteMantenimiento = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteMantenimiento>>,
      TError,
      DeleteMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteMantenimiento>>,
  TError,
  DeleteMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Mantenimientos
 */
export const updateMantenimiento = (
  id: number,
  mantenimiento: BodyType<Mantenimiento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Mantenimientos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: mantenimiento,
      signal,
    },
    options,
  );
};

export const getUpdateMantenimientoMutationKey = () => ['updateMantenimiento'] as const;

export const getUpdateMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateMantenimiento>>,
    TError,
    UpdateMantenimientoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateMantenimiento>>,
  TError,
  UpdateMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateMantenimientoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateMantenimiento>>,
    UpdateMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateMantenimiento(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof updateMantenimiento>>>;
export type UpdateMantenimientoMutationBody = BodyType<Mantenimiento>;
export type UpdateMantenimientoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateMantenimientoMutationVariables = { id: number; data: BodyType<Mantenimiento> };

/** @summary Update entity in Mantenimientos */
export const useUpdateMantenimiento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateMantenimiento>>,
      TError,
      UpdateMantenimientoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateMantenimiento>>,
  TError,
  UpdateMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Get MonedaMontoRecambio from Mantenimientos
 */
export const mantenimientosGetMonedaMontoRecambio = (
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    { url: `/simaveh/Mantenimientos(${id})/MonedaMontoRecambio`, method: 'GET', params, signal },
    options,
  );
};

export const getMantenimientosGetMonedaMontoRecambioQueryKey = (
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
) => {
  return [`/simaveh/Mantenimientos(${id})/MonedaMontoRecambio`, ...(params ? [params] : [])] as const;
};

export const getMantenimientosGetMonedaMontoRecambioQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMantenimientosGetMonedaMontoRecambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>> = ({ signal }) =>
    mantenimientosGetMonedaMontoRecambio(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type MantenimientosGetMonedaMontoRecambioQueryResult = NonNullable<
  Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>
>;
export type MantenimientosGetMonedaMontoRecambioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get MonedaMontoRecambio from Mantenimientos */
export function useMantenimientosGetMonedaMontoRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | MantenimientosGetMonedaMontoRecambioParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
          TError,
          Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaMontoRecambio from Mantenimientos */
export function useMantenimientosGetMonedaMontoRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
          TError,
          Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaMontoRecambio from Mantenimientos */
export function useMantenimientosGetMonedaMontoRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaMontoRecambio from Mantenimientos */
export function useMantenimientosGetMonedaMontoRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetMonedaMontoRecambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getMantenimientosGetMonedaMontoRecambioQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Recambio from Mantenimientos
 */
export const mantenimientosGetRecambio = (
  id: number,
  params?: MantenimientosGetRecambioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Recambio>(
    { url: `/simaveh/Mantenimientos(${id})/Recambio`, method: 'GET', params, signal },
    options,
  );
};

export const getMantenimientosGetRecambioQueryKey = (id: number, params?: MantenimientosGetRecambioParams) => {
  return [`/simaveh/Mantenimientos(${id})/Recambio`, ...(params ? [params] : [])] as const;
};

export const getMantenimientosGetRecambioQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetRecambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMantenimientosGetRecambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetRecambio>>> = ({ signal }) =>
    mantenimientosGetRecambio(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type MantenimientosGetRecambioQueryResult = NonNullable<Awaited<ReturnType<typeof mantenimientosGetRecambio>>>;
export type MantenimientosGetRecambioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Recambio from Mantenimientos */
export function useMantenimientosGetRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | MantenimientosGetRecambioParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
          TError,
          Awaited<ReturnType<typeof mantenimientosGetRecambio>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Recambio from Mantenimientos */
export function useMantenimientosGetRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetRecambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
          TError,
          Awaited<ReturnType<typeof mantenimientosGetRecambio>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Recambio from Mantenimientos */
export function useMantenimientosGetRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetRecambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Recambio from Mantenimientos */
export function useMantenimientosGetRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetRecambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getMantenimientosGetRecambioQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Reparador from Mantenimientos
 */
export const mantenimientosGetReparador = (
  id: number,
  params?: MantenimientosGetReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Reparador>(
    { url: `/simaveh/Mantenimientos(${id})/Reparador`, method: 'GET', params, signal },
    options,
  );
};

export const getMantenimientosGetReparadorQueryKey = (id: number, params?: MantenimientosGetReparadorParams) => {
  return [`/simaveh/Mantenimientos(${id})/Reparador`, ...(params ? [params] : [])] as const;
};

export const getMantenimientosGetReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMantenimientosGetReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetReparador>>> = ({ signal }) =>
    mantenimientosGetReparador(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof mantenimientosGetReparador>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type MantenimientosGetReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof mantenimientosGetReparador>>>;
export type MantenimientosGetReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Reparador from Mantenimientos */
export function useMantenimientosGetReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | MantenimientosGetReparadorParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof mantenimientosGetReparador>>,
          TError,
          Awaited<ReturnType<typeof mantenimientosGetReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Reparador from Mantenimientos */
export function useMantenimientosGetReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof mantenimientosGetReparador>>,
          TError,
          Awaited<ReturnType<typeof mantenimientosGetReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Reparador from Mantenimientos */
export function useMantenimientosGetReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Reparador from Mantenimientos */
export function useMantenimientosGetReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getMantenimientosGetReparadorQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get ServicioReparador from Mantenimientos
 */
export const mantenimientosGetServicioReparador = (
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparador>(
    { url: `/simaveh/Mantenimientos(${id})/ServicioReparador`, method: 'GET', params, signal },
    options,
  );
};

export const getMantenimientosGetServicioReparadorQueryKey = (
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
) => {
  return [`/simaveh/Mantenimientos(${id})/ServicioReparador`, ...(params ? [params] : [])] as const;
};

export const getMantenimientosGetServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMantenimientosGetServicioReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>> = ({ signal }) =>
    mantenimientosGetServicioReparador(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type MantenimientosGetServicioReparadorQueryResult = NonNullable<
  Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>
>;
export type MantenimientosGetServicioReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get ServicioReparador from Mantenimientos */
export function useMantenimientosGetServicioReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | MantenimientosGetServicioReparadorParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
          TError,
          Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServicioReparador from Mantenimientos */
export function useMantenimientosGetServicioReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
          TError,
          Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServicioReparador from Mantenimientos */
export function useMantenimientosGetServicioReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServicioReparador from Mantenimientos */
export function useMantenimientosGetServicioReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MantenimientosGetServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getMantenimientosGetServicioReparadorQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Mantenimiento.
 */
export const mantenimientosUpdateRef = (
  id: number,
  navigationProperty: 'MonedaMontoRecambio' | 'Recambio' | 'Reparador' | 'ServicioReparador',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Mantenimientos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getMantenimientosUpdateRefMutationKey = () => ['mantenimientosUpdateRef'] as const;

export const getMantenimientosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
    TError,
    MantenimientosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
  TError,
  MantenimientosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getMantenimientosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
    MantenimientosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return mantenimientosUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type MantenimientosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof mantenimientosUpdateRef>>>;
export type MantenimientosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type MantenimientosUpdateRefMutationError = ErrorType<void>;
export type MantenimientosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'MonedaMontoRecambio' | 'Recambio' | 'Reparador' | 'ServicioReparador';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Mantenimiento. */
export const useMantenimientosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
      TError,
      MantenimientosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
  TError,
  MantenimientosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getMantenimientosUpdateRefMutationOptions(options), queryClient);
};
