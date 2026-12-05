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
  GetTipoEntidadReparadoraParams,
  ListTipoEntidadReparadoraParams,
  TipoEntidadReparadora,
  TipoEntidadReparadoraCollectionResponseResponse,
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
 * @summary Get entities from TiposEntidadReparadora
 */
export const listTipoEntidadReparadora = (
  params?: ListTipoEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoEntidadReparadoraCollectionResponseResponse>(
    { url: `/simaveh/TiposEntidadReparadora`, method: 'GET', params, signal },
    options,
  );
};

export const getListTipoEntidadReparadoraQueryKey = (params?: ListTipoEntidadReparadoraParams) => {
  return [`/simaveh/TiposEntidadReparadora`, ...(params ? [params] : [])] as const;
};

export const getListTipoEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoEntidadReparadoraQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoEntidadReparadora>>> = ({ signal }) =>
    listTipoEntidadReparadora(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListTipoEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoEntidadReparadora>>>;
export type ListTipoEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposEntidadReparadora */
export function useListTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListTipoEntidadReparadoraParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof listTipoEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposEntidadReparadora */
export function useListTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof listTipoEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposEntidadReparadora */
export function useListTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposEntidadReparadora */
export function useListTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListTipoEntidadReparadoraQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to TiposEntidadReparadora
 */
export const createTipoEntidadReparadora = (
  tipoEntidadReparadora: BodyType<TipoEntidadReparadora>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoEntidadReparadora>(
    {
      url: `/simaveh/TiposEntidadReparadora`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoEntidadReparadora,
      signal,
    },
    options,
  );
};

export const getCreateTipoEntidadReparadoraMutationKey = () => ['createTipoEntidadReparadora'] as const;

export const getCreateTipoEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
    TError,
    CreateTipoEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
  TError,
  CreateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
    CreateTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoEntidadReparadora(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>
>;
export type CreateTipoEntidadReparadoraMutationBody = BodyType<TipoEntidadReparadora>;
export type CreateTipoEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoEntidadReparadoraMutationVariables = { data: BodyType<TipoEntidadReparadora> };

/** @summary Add new entity to TiposEntidadReparadora */
export const useCreateTipoEntidadReparadora = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
      TError,
      CreateTipoEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
  TError,
  CreateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposEntidadReparadora by key
 */
export const getTipoEntidadReparadora = (
  id: number,
  params?: GetTipoEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoEntidadReparadora>(
    { url: `/simaveh/TiposEntidadReparadora(${id})`, method: 'GET', params, signal },
    options,
  );
};

export const getGetTipoEntidadReparadoraQueryKey = (id: number, params?: GetTipoEntidadReparadoraParams) => {
  return [`/simaveh/TiposEntidadReparadora(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoEntidadReparadora>>> = ({ signal }) =>
    getTipoEntidadReparadora(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetTipoEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoEntidadReparadora>>>;
export type GetTipoEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposEntidadReparadora by key */
export function useGetTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetTipoEntidadReparadoraParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof getTipoEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposEntidadReparadora by key */
export function useGetTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof getTipoEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposEntidadReparadora by key */
export function useGetTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposEntidadReparadora by key */
export function useGetTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetTipoEntidadReparadoraQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a TipoEntidadReparadora existente (todas sus propiedades).
 */
export const replaceTipoEntidadReparadora = (
  id: number,
  tipoEntidadReparadora: BodyType<TipoEntidadReparadora>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposEntidadReparadora(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoEntidadReparadora,
      signal,
    },
    options,
  );
};

export const getReplaceTipoEntidadReparadoraMutationKey = () => ['replaceTipoEntidadReparadora'] as const;

export const getReplaceTipoEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
    TError,
    ReplaceTipoEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
  TError,
  ReplaceTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
    ReplaceTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoEntidadReparadora(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>
>;
export type ReplaceTipoEntidadReparadoraMutationBody = BodyType<TipoEntidadReparadora>;
export type ReplaceTipoEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoEntidadReparadoraMutationVariables = { id: number; data: BodyType<TipoEntidadReparadora> };

/** @summary Reemplaza un/a TipoEntidadReparadora existente (todas sus propiedades). */
export const useReplaceTipoEntidadReparadora = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
      TError,
      ReplaceTipoEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
  TError,
  ReplaceTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposEntidadReparadora
 */
export const deleteTipoEntidadReparadora = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/TiposEntidadReparadora(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoEntidadReparadoraMutationKey = () => ['deleteTipoEntidadReparadora'] as const;

export const getDeleteTipoEntidadReparadoraMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
    TError,
    DeleteTipoEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
  TError,
  DeleteTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
    DeleteTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoEntidadReparadora(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>
>;

export type DeleteTipoEntidadReparadoraMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoEntidadReparadoraMutationVariables = { id: number };

/** @summary Delete entity from TiposEntidadReparadora */
export const useDeleteTipoEntidadReparadora = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
      TError,
      DeleteTipoEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
  TError,
  DeleteTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposEntidadReparadora
 */
export const updateTipoEntidadReparadora = (
  id: number,
  tipoEntidadReparadora: BodyType<TipoEntidadReparadora>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposEntidadReparadora(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoEntidadReparadora,
      signal,
    },
    options,
  );
};

export const getUpdateTipoEntidadReparadoraMutationKey = () => ['updateTipoEntidadReparadora'] as const;

export const getUpdateTipoEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
    TError,
    UpdateTipoEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
  TError,
  UpdateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
    UpdateTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoEntidadReparadora(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>
>;
export type UpdateTipoEntidadReparadoraMutationBody = BodyType<TipoEntidadReparadora>;
export type UpdateTipoEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoEntidadReparadoraMutationVariables = { id: number; data: BodyType<TipoEntidadReparadora> };

/** @summary Update entity in TiposEntidadReparadora */
export const useUpdateTipoEntidadReparadora = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
      TError,
      UpdateTipoEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
  TError,
  UpdateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoEntidadReparadoraMutationOptions(options), queryClient);
};
