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
  GetTipoTelefonoParams,
  ListTipoTelefonoParams,
  TipoTelefono,
  TipoTelefonoCollectionResponseResponse,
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
 * @summary Get entities from TiposTelefono
 */
export const listTipoTelefono = (
  params?: ListTipoTelefonoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoTelefonoCollectionResponseResponse>(
    { url: `/simaveh/TiposTelefono`, method: 'GET', params, signal },
    options,
  );
};

export const getListTipoTelefonoQueryKey = (params?: ListTipoTelefonoParams) => {
  return [`/simaveh/TiposTelefono`, ...(params ? [params] : [])] as const;
};

export const getListTipoTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoTelefonoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoTelefono>>> = ({ signal }) =>
    listTipoTelefono(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoTelefono>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListTipoTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoTelefono>>>;
export type ListTipoTelefonoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposTelefono */
export function useListTipoTelefono<
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListTipoTelefonoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoTelefono>>,
          TError,
          Awaited<ReturnType<typeof listTipoTelefono>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposTelefono */
export function useListTipoTelefono<
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoTelefono>>,
          TError,
          Awaited<ReturnType<typeof listTipoTelefono>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposTelefono */
export function useListTipoTelefono<
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposTelefono */
export function useListTipoTelefono<
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListTipoTelefonoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to TiposTelefono
 */
export const createTipoTelefono = (
  tipoTelefono: BodyType<TipoTelefono>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoTelefono>(
    {
      url: `/simaveh/TiposTelefono`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoTelefono,
      signal,
    },
    options,
  );
};

export const getCreateTipoTelefonoMutationKey = () => ['createTipoTelefono'] as const;

export const getCreateTipoTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoTelefono>>,
    TError,
    CreateTipoTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoTelefono>>,
  TError,
  CreateTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoTelefono>>,
    CreateTipoTelefonoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoTelefono(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoTelefono>>>;
export type CreateTipoTelefonoMutationBody = BodyType<TipoTelefono>;
export type CreateTipoTelefonoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoTelefonoMutationVariables = { data: BodyType<TipoTelefono> };

/** @summary Add new entity to TiposTelefono */
export const useCreateTipoTelefono = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoTelefono>>,
      TError,
      CreateTipoTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createTipoTelefono>>,
  TError,
  CreateTipoTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposTelefono by key
 */
export const getTipoTelefono = (
  id: number,
  params?: GetTipoTelefonoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoTelefono>({ url: `/simaveh/TiposTelefono(${id})`, method: 'GET', params, signal }, options);
};

export const getGetTipoTelefonoQueryKey = (id: number, params?: GetTipoTelefonoParams) => {
  return [`/simaveh/TiposTelefono(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoTelefonoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoTelefono>>> = ({ signal }) =>
    getTipoTelefono(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getTipoTelefono>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetTipoTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoTelefono>>>;
export type GetTipoTelefonoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposTelefono by key */
export function useGetTipoTelefono<
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetTipoTelefonoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoTelefono>>,
          TError,
          Awaited<ReturnType<typeof getTipoTelefono>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposTelefono by key */
export function useGetTipoTelefono<
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoTelefono>>,
          TError,
          Awaited<ReturnType<typeof getTipoTelefono>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposTelefono by key */
export function useGetTipoTelefono<
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposTelefono by key */
export function useGetTipoTelefono<
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetTipoTelefonoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a TipoTelefono existente (todas sus propiedades).
 */
export const replaceTipoTelefono = (
  id: number,
  tipoTelefono: BodyType<TipoTelefono>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposTelefono(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoTelefono,
      signal,
    },
    options,
  );
};

export const getReplaceTipoTelefonoMutationKey = () => ['replaceTipoTelefono'] as const;

export const getReplaceTipoTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoTelefono>>,
    TError,
    ReplaceTipoTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoTelefono>>,
  TError,
  ReplaceTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoTelefono>>,
    ReplaceTipoTelefonoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoTelefono(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoTelefono>>>;
export type ReplaceTipoTelefonoMutationBody = BodyType<TipoTelefono>;
export type ReplaceTipoTelefonoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoTelefonoMutationVariables = { id: number; data: BodyType<TipoTelefono> };

/** @summary Reemplaza un/a TipoTelefono existente (todas sus propiedades). */
export const useReplaceTipoTelefono = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoTelefono>>,
      TError,
      ReplaceTipoTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceTipoTelefono>>,
  TError,
  ReplaceTipoTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposTelefono
 */
export const deleteTipoTelefono = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/TiposTelefono(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoTelefonoMutationKey = () => ['deleteTipoTelefono'] as const;

export const getDeleteTipoTelefonoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoTelefono>>,
    TError,
    DeleteTipoTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoTelefono>>,
  TError,
  DeleteTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoTelefono>>,
    DeleteTipoTelefonoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoTelefono(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoTelefono>>>;

export type DeleteTipoTelefonoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoTelefonoMutationVariables = { id: number };

/** @summary Delete entity from TiposTelefono */
export const useDeleteTipoTelefono = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoTelefono>>,
      TError,
      DeleteTipoTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteTipoTelefono>>,
  TError,
  DeleteTipoTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposTelefono
 */
export const updateTipoTelefono = (
  id: number,
  tipoTelefono: BodyType<TipoTelefono>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposTelefono(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoTelefono,
      signal,
    },
    options,
  );
};

export const getUpdateTipoTelefonoMutationKey = () => ['updateTipoTelefono'] as const;

export const getUpdateTipoTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoTelefono>>,
    TError,
    UpdateTipoTelefonoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoTelefono>>,
  TError,
  UpdateTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoTelefono>>,
    UpdateTipoTelefonoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoTelefono(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoTelefono>>>;
export type UpdateTipoTelefonoMutationBody = BodyType<TipoTelefono>;
export type UpdateTipoTelefonoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoTelefonoMutationVariables = { id: number; data: BodyType<TipoTelefono> };

/** @summary Update entity in TiposTelefono */
export const useUpdateTipoTelefono = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoTelefono>>,
      TError,
      UpdateTipoTelefonoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateTipoTelefono>>,
  TError,
  UpdateTipoTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoTelefonoMutationOptions(options), queryClient);
};
