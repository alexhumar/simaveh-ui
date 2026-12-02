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
  GetTipoDocumentoParams,
  ListTipoDocumentoParams,
  TipoDocumento,
  TipoDocumentoCollectionResponseResponse,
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
 * @summary Get entities from TiposDocumento
 */
export const listTipoDocumento = (
  params?: ListTipoDocumentoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumentoCollectionResponseResponse>(
    { url: `/simaveh/TiposDocumento`, method: 'GET', params, signal },
    options,
  );
};

export const getListTipoDocumentoQueryKey = (params?: ListTipoDocumentoParams) => {
  return [`/simaveh/TiposDocumento`, ...(params ? [params] : [])] as const;
};

export const getListTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoDocumentoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoDocumento>>> = ({ signal }) =>
    listTipoDocumento(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoDocumento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoDocumento>>>;
export type ListTipoDocumentoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposDocumento */
export function useListTipoDocumento<
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListTipoDocumentoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoDocumento>>,
          TError,
          Awaited<ReturnType<typeof listTipoDocumento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposDocumento */
export function useListTipoDocumento<
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoDocumento>>,
          TError,
          Awaited<ReturnType<typeof listTipoDocumento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposDocumento */
export function useListTipoDocumento<
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposDocumento */
export function useListTipoDocumento<
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListTipoDocumentoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to TiposDocumento
 */
export const createTipoDocumento = (
  tipoDocumento: BodyType<TipoDocumento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumento>(
    {
      url: `/simaveh/TiposDocumento`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoDocumento,
      signal,
    },
    options,
  );
};

export const getCreateTipoDocumentoMutationKey = () => ['createTipoDocumento'] as const;

export const getCreateTipoDocumentoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoDocumento>>,
    TError,
    CreateTipoDocumentoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoDocumento>>,
  TError,
  CreateTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoDocumentoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoDocumento>>,
    CreateTipoDocumentoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoDocumento(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoDocumento>>>;
export type CreateTipoDocumentoMutationBody = BodyType<TipoDocumento>;
export type CreateTipoDocumentoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoDocumentoMutationVariables = { data: BodyType<TipoDocumento> };

/** @summary Add new entity to TiposDocumento */
export const useCreateTipoDocumento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoDocumento>>,
      TError,
      CreateTipoDocumentoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createTipoDocumento>>,
  TError,
  CreateTipoDocumentoMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoDocumentoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposDocumento by key
 */
export const getTipoDocumento = (
  id: number,
  params?: GetTipoDocumentoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumento>({ url: `/simaveh/TiposDocumento(${id})`, method: 'GET', params, signal }, options);
};

export const getGetTipoDocumentoQueryKey = (id: number, params?: GetTipoDocumentoParams) => {
  return [`/simaveh/TiposDocumento(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoDocumento>>> = ({ signal }) =>
    getTipoDocumento(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getTipoDocumento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoDocumento>>>;
export type GetTipoDocumentoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposDocumento by key */
export function useGetTipoDocumento<
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetTipoDocumentoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoDocumento>>,
          TError,
          Awaited<ReturnType<typeof getTipoDocumento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposDocumento by key */
export function useGetTipoDocumento<
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoDocumento>>,
          TError,
          Awaited<ReturnType<typeof getTipoDocumento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposDocumento by key */
export function useGetTipoDocumento<
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposDocumento by key */
export function useGetTipoDocumento<
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetTipoDocumentoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a TipoDocumento existente (todas sus propiedades).
 */
export const replaceTipoDocumento = (
  id: number,
  tipoDocumento: BodyType<TipoDocumento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposDocumento(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoDocumento,
      signal,
    },
    options,
  );
};

export const getReplaceTipoDocumentoMutationKey = () => ['replaceTipoDocumento'] as const;

export const getReplaceTipoDocumentoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoDocumento>>,
    TError,
    ReplaceTipoDocumentoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoDocumento>>,
  TError,
  ReplaceTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoDocumentoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoDocumento>>,
    ReplaceTipoDocumentoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoDocumento(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoDocumento>>>;
export type ReplaceTipoDocumentoMutationBody = BodyType<TipoDocumento>;
export type ReplaceTipoDocumentoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoDocumentoMutationVariables = { id: number; data: BodyType<TipoDocumento> };

/** @summary Reemplaza un/a TipoDocumento existente (todas sus propiedades). */
export const useReplaceTipoDocumento = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoDocumento>>,
      TError,
      ReplaceTipoDocumentoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceTipoDocumento>>,
  TError,
  ReplaceTipoDocumentoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoDocumentoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposDocumento
 */
export const deleteTipoDocumento = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/TiposDocumento(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoDocumentoMutationKey = () => ['deleteTipoDocumento'] as const;

export const getDeleteTipoDocumentoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoDocumento>>,
    TError,
    DeleteTipoDocumentoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoDocumento>>,
  TError,
  DeleteTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoDocumentoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoDocumento>>,
    DeleteTipoDocumentoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoDocumento(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoDocumento>>>;

export type DeleteTipoDocumentoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoDocumentoMutationVariables = { id: number };

/** @summary Delete entity from TiposDocumento */
export const useDeleteTipoDocumento = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoDocumento>>,
      TError,
      DeleteTipoDocumentoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteTipoDocumento>>,
  TError,
  DeleteTipoDocumentoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoDocumentoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposDocumento
 */
export const updateTipoDocumento = (
  id: number,
  tipoDocumento: BodyType<TipoDocumento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposDocumento(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoDocumento,
      signal,
    },
    options,
  );
};

export const getUpdateTipoDocumentoMutationKey = () => ['updateTipoDocumento'] as const;

export const getUpdateTipoDocumentoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoDocumento>>,
    TError,
    UpdateTipoDocumentoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoDocumento>>,
  TError,
  UpdateTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoDocumentoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoDocumento>>,
    UpdateTipoDocumentoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoDocumento(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoDocumento>>>;
export type UpdateTipoDocumentoMutationBody = BodyType<TipoDocumento>;
export type UpdateTipoDocumentoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoDocumentoMutationVariables = { id: number; data: BodyType<TipoDocumento> };

/** @summary Update entity in TiposDocumento */
export const useUpdateTipoDocumento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoDocumento>>,
      TError,
      UpdateTipoDocumentoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateTipoDocumento>>,
  TError,
  UpdateTipoDocumentoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoDocumentoMutationOptions(options), queryClient);
};
