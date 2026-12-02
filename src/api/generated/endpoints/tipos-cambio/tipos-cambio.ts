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
  GetTipoCambioParams,
  ListTipoCambioParams,
  Moneda,
  ReferenceUpdate,
  TipoCambio,
  TipoCambioCollectionResponseResponse,
  TiposCambioGetMonedaDestinoParams,
  TiposCambioGetMonedaOrigenParams,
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
 * @summary Get entities from TiposCambio
 */
export const listTipoCambio = (
  params?: ListTipoCambioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoCambioCollectionResponseResponse>(
    { url: `/simaveh/TiposCambio`, method: 'GET', params, signal },
    options,
  );
};

export const getListTipoCambioQueryKey = (params?: ListTipoCambioParams) => {
  return [`/simaveh/TiposCambio`, ...(params ? [params] : [])] as const;
};

export const getListTipoCambioQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoCambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoCambioQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoCambio>>> = ({ signal }) =>
    listTipoCambio(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoCambio>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListTipoCambioQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoCambio>>>;
export type ListTipoCambioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposCambio */
export function useListTipoCambio<
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListTipoCambioParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoCambio>>,
          TError,
          Awaited<ReturnType<typeof listTipoCambio>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposCambio */
export function useListTipoCambio<
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoCambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoCambio>>,
          TError,
          Awaited<ReturnType<typeof listTipoCambio>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposCambio */
export function useListTipoCambio<
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoCambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposCambio */
export function useListTipoCambio<
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoCambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListTipoCambioQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to TiposCambio
 */
export const createTipoCambio = (
  tipoCambio: BodyType<TipoCambio>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoCambio>(
    {
      url: `/simaveh/TiposCambio`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoCambio,
      signal,
    },
    options,
  );
};

export const getCreateTipoCambioMutationKey = () => ['createTipoCambio'] as const;

export const getCreateTipoCambioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoCambio>>,
    TError,
    CreateTipoCambioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoCambio>>,
  TError,
  CreateTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoCambioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoCambio>>,
    CreateTipoCambioMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoCambio(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoCambio>>>;
export type CreateTipoCambioMutationBody = BodyType<TipoCambio>;
export type CreateTipoCambioMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoCambioMutationVariables = { data: BodyType<TipoCambio> };

/** @summary Add new entity to TiposCambio */
export const useCreateTipoCambio = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoCambio>>,
      TError,
      CreateTipoCambioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createTipoCambio>>,
  TError,
  CreateTipoCambioMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoCambioMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposCambio by key
 */
export const getTipoCambio = (
  id: number,
  params?: GetTipoCambioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoCambio>({ url: `/simaveh/TiposCambio(${id})`, method: 'GET', params, signal }, options);
};

export const getGetTipoCambioQueryKey = (id: number, params?: GetTipoCambioParams) => {
  return [`/simaveh/TiposCambio(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoCambioQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoCambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoCambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoCambio>>> = ({ signal }) =>
    getTipoCambio(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getTipoCambio>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetTipoCambioQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoCambio>>>;
export type GetTipoCambioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposCambio by key */
export function useGetTipoCambio<
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetTipoCambioParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoCambio>>,
          TError,
          Awaited<ReturnType<typeof getTipoCambio>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposCambio by key */
export function useGetTipoCambio<
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoCambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoCambio>>,
          TError,
          Awaited<ReturnType<typeof getTipoCambio>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposCambio by key */
export function useGetTipoCambio<
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoCambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposCambio by key */
export function useGetTipoCambio<
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoCambioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetTipoCambioQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a TipoCambio existente (todas sus propiedades).
 */
export const replaceTipoCambio = (
  id: number,
  tipoCambio: BodyType<TipoCambio>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposCambio(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoCambio,
      signal,
    },
    options,
  );
};

export const getReplaceTipoCambioMutationKey = () => ['replaceTipoCambio'] as const;

export const getReplaceTipoCambioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoCambio>>,
    TError,
    ReplaceTipoCambioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoCambio>>,
  TError,
  ReplaceTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoCambioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoCambio>>,
    ReplaceTipoCambioMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoCambio(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoCambio>>>;
export type ReplaceTipoCambioMutationBody = BodyType<TipoCambio>;
export type ReplaceTipoCambioMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoCambioMutationVariables = { id: number; data: BodyType<TipoCambio> };

/** @summary Reemplaza un/a TipoCambio existente (todas sus propiedades). */
export const useReplaceTipoCambio = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoCambio>>,
      TError,
      ReplaceTipoCambioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceTipoCambio>>,
  TError,
  ReplaceTipoCambioMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoCambioMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposCambio
 */
export const deleteTipoCambio = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/TiposCambio(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoCambioMutationKey = () => ['deleteTipoCambio'] as const;

export const getDeleteTipoCambioMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoCambio>>,
    TError,
    DeleteTipoCambioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoCambio>>,
  TError,
  DeleteTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoCambioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoCambio>>,
    DeleteTipoCambioMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoCambio(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoCambio>>>;

export type DeleteTipoCambioMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoCambioMutationVariables = { id: number };

/** @summary Delete entity from TiposCambio */
export const useDeleteTipoCambio = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoCambio>>,
      TError,
      DeleteTipoCambioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteTipoCambio>>,
  TError,
  DeleteTipoCambioMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoCambioMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposCambio
 */
export const updateTipoCambio = (
  id: number,
  tipoCambio: BodyType<TipoCambio>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposCambio(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoCambio,
      signal,
    },
    options,
  );
};

export const getUpdateTipoCambioMutationKey = () => ['updateTipoCambio'] as const;

export const getUpdateTipoCambioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoCambio>>,
    TError,
    UpdateTipoCambioMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoCambio>>,
  TError,
  UpdateTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoCambioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoCambio>>,
    UpdateTipoCambioMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoCambio(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoCambio>>>;
export type UpdateTipoCambioMutationBody = BodyType<TipoCambio>;
export type UpdateTipoCambioMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoCambioMutationVariables = { id: number; data: BodyType<TipoCambio> };

/** @summary Update entity in TiposCambio */
export const useUpdateTipoCambio = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoCambio>>,
      TError,
      UpdateTipoCambioMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateTipoCambio>>,
  TError,
  UpdateTipoCambioMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoCambioMutationOptions(options), queryClient);
};
/**
 * @summary Get MonedaDestino from TiposCambio
 */
export const tiposCambioGetMonedaDestino = (
  id: number,
  params?: TiposCambioGetMonedaDestinoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    { url: `/simaveh/TiposCambio(${id})/MonedaDestino`, method: 'GET', params, signal },
    options,
  );
};

export const getTiposCambioGetMonedaDestinoQueryKey = (id: number, params?: TiposCambioGetMonedaDestinoParams) => {
  return [`/simaveh/TiposCambio(${id})/MonedaDestino`, ...(params ? [params] : [])] as const;
};

export const getTiposCambioGetMonedaDestinoQueryOptions = <
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TiposCambioGetMonedaDestinoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getTiposCambioGetMonedaDestinoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>> = ({ signal }) =>
    tiposCambioGetMonedaDestino(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type TiposCambioGetMonedaDestinoQueryResult = NonNullable<
  Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>
>;
export type TiposCambioGetMonedaDestinoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get MonedaDestino from TiposCambio */
export function useTiposCambioGetMonedaDestino<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | TiposCambioGetMonedaDestinoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
          TError,
          Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaDestino from TiposCambio */
export function useTiposCambioGetMonedaDestino<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TiposCambioGetMonedaDestinoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
          TError,
          Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaDestino from TiposCambio */
export function useTiposCambioGetMonedaDestino<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TiposCambioGetMonedaDestinoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaDestino from TiposCambio */
export function useTiposCambioGetMonedaDestino<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TiposCambioGetMonedaDestinoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getTiposCambioGetMonedaDestinoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get MonedaOrigen from TiposCambio
 */
export const tiposCambioGetMonedaOrigen = (
  id: number,
  params?: TiposCambioGetMonedaOrigenParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    { url: `/simaveh/TiposCambio(${id})/MonedaOrigen`, method: 'GET', params, signal },
    options,
  );
};

export const getTiposCambioGetMonedaOrigenQueryKey = (id: number, params?: TiposCambioGetMonedaOrigenParams) => {
  return [`/simaveh/TiposCambio(${id})/MonedaOrigen`, ...(params ? [params] : [])] as const;
};

export const getTiposCambioGetMonedaOrigenQueryOptions = <
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TiposCambioGetMonedaOrigenParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getTiposCambioGetMonedaOrigenQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>> = ({ signal }) =>
    tiposCambioGetMonedaOrigen(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type TiposCambioGetMonedaOrigenQueryResult = NonNullable<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>>;
export type TiposCambioGetMonedaOrigenQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get MonedaOrigen from TiposCambio */
export function useTiposCambioGetMonedaOrigen<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | TiposCambioGetMonedaOrigenParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
          TError,
          Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaOrigen from TiposCambio */
export function useTiposCambioGetMonedaOrigen<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TiposCambioGetMonedaOrigenParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
          TError,
          Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaOrigen from TiposCambio */
export function useTiposCambioGetMonedaOrigen<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TiposCambioGetMonedaOrigenParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaOrigen from TiposCambio */
export function useTiposCambioGetMonedaOrigen<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TiposCambioGetMonedaOrigenParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getTiposCambioGetMonedaOrigenQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de TipoCambio.
 */
export const tiposCambioUpdateRef = (
  id: number,
  navigationProperty: 'MonedaDestino' | 'MonedaOrigen',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposCambio(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getTiposCambioUpdateRefMutationKey = () => ['tiposCambioUpdateRef'] as const;

export const getTiposCambioUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
    TError,
    TiposCambioUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
  TError,
  TiposCambioUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getTiposCambioUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
    TiposCambioUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return tiposCambioUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type TiposCambioUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof tiposCambioUpdateRef>>>;
export type TiposCambioUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type TiposCambioUpdateRefMutationError = ErrorType<void>;
export type TiposCambioUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'MonedaDestino' | 'MonedaOrigen';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de TipoCambio. */
export const useTiposCambioUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
      TError,
      TiposCambioUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
  TError,
  TiposCambioUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getTiposCambioUpdateRefMutationOptions(options), queryClient);
};
