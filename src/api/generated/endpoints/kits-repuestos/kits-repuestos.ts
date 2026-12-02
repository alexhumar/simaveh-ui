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
  GetKitParams,
  Kit,
  KitCollectionResponseResponse,
  KitsRepuestosGetMarcaParams,
  KitsRepuestosListRepuestosParams,
  ListKitParams,
  Marca,
  ReferenceCreate,
  ReferenceUpdate,
  RepuestoCollectionResponseResponse,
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
 * @summary Get entities from KitsRepuestos
 */
export const listKit = (params?: ListKitParams, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<KitCollectionResponseResponse>(
    { url: `/simaveh/KitsRepuestos`, method: 'GET', params, signal },
    options,
  );
};

export const getListKitQueryKey = (params?: ListKitParams) => {
  return [`/simaveh/KitsRepuestos`, ...(params ? [params] : [])] as const;
};

export const getListKitQueryOptions = <
  TData = Awaited<ReturnType<typeof listKit>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListKitParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListKitQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listKit>>> = ({ signal }) =>
    listKit(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listKit>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListKitQueryResult = NonNullable<Awaited<ReturnType<typeof listKit>>>;
export type ListKitQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from KitsRepuestos */
export function useListKit<TData = Awaited<ReturnType<typeof listKit>>, TError = ErrorType<void | ErrorResponse>>(
  params: undefined | ListKitParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof listKit>>, TError, Awaited<ReturnType<typeof listKit>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from KitsRepuestos */
export function useListKit<TData = Awaited<ReturnType<typeof listKit>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListKitParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof listKit>>, TError, Awaited<ReturnType<typeof listKit>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from KitsRepuestos */
export function useListKit<TData = Awaited<ReturnType<typeof listKit>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListKitParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from KitsRepuestos */
export function useListKit<TData = Awaited<ReturnType<typeof listKit>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListKitParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListKitQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to KitsRepuestos
 */
export const createKit = (kit: BodyType<Kit>, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Kit>(
    {
      url: `/simaveh/KitsRepuestos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: kit,
      signal,
    },
    options,
  );
};

export const getCreateKitMutationKey = () => ['createKit'] as const;

export const getCreateKitMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext> => {
  const mutationKey = getCreateKitMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createKit>>, CreateKitMutationVariables> = (props) => {
    const { data } = props ?? {};

    return createKit(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateKitMutationResult = NonNullable<Awaited<ReturnType<typeof createKit>>>;
export type CreateKitMutationBody = BodyType<Kit>;
export type CreateKitMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateKitMutationVariables = { data: BodyType<Kit> };

/** @summary Add new entity to KitsRepuestos */
export const useCreateKit = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext> => {
  return useMutation(getCreateKitMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from KitsRepuestos by key
 */
export const getKit = (
  id: number,
  params?: GetKitParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Kit>({ url: `/simaveh/KitsRepuestos(${id})`, method: 'GET', params, signal }, options);
};

export const getGetKitQueryKey = (id: number, params?: GetKitParams) => {
  return [`/simaveh/KitsRepuestos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetKitQueryOptions = <
  TData = Awaited<ReturnType<typeof getKit>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetKitParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetKitQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getKit>>> = ({ signal }) =>
    getKit(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getKit>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetKitQueryResult = NonNullable<Awaited<ReturnType<typeof getKit>>>;
export type GetKitQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from KitsRepuestos by key */
export function useGetKit<TData = Awaited<ReturnType<typeof getKit>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params: undefined | GetKitParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getKit>>, TError, Awaited<ReturnType<typeof getKit>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from KitsRepuestos by key */
export function useGetKit<TData = Awaited<ReturnType<typeof getKit>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetKitParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof getKit>>, TError, Awaited<ReturnType<typeof getKit>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from KitsRepuestos by key */
export function useGetKit<TData = Awaited<ReturnType<typeof getKit>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetKitParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from KitsRepuestos by key */
export function useGetKit<TData = Awaited<ReturnType<typeof getKit>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetKitParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetKitQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Kit existente (todas sus propiedades).
 */
export const replaceKit = (
  id: number,
  kit: BodyType<Kit>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/KitsRepuestos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: kit,
      signal,
    },
    options,
  );
};

export const getReplaceKitMutationKey = () => ['replaceKit'] as const;

export const getReplaceKitMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof replaceKit>>, TError, ReplaceKitMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceKit>>, TError, ReplaceKitMutationVariables, TContext> => {
  const mutationKey = getReplaceKitMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceKit>>, ReplaceKitMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return replaceKit(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceKitMutationResult = NonNullable<Awaited<ReturnType<typeof replaceKit>>>;
export type ReplaceKitMutationBody = BodyType<Kit>;
export type ReplaceKitMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceKitMutationVariables = { id: number; data: BodyType<Kit> };

/** @summary Reemplaza un/a Kit existente (todas sus propiedades). */
export const useReplaceKit = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceKit>>,
      TError,
      ReplaceKitMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replaceKit>>, TError, ReplaceKitMutationVariables, TContext> => {
  return useMutation(getReplaceKitMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from KitsRepuestos
 */
export const deleteKit = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/KitsRepuestos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteKitMutationKey = () => ['deleteKit'] as const;

export const getDeleteKitMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext> => {
  const mutationKey = getDeleteKitMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteKit>>, DeleteKitMutationVariables> = (props) => {
    const { id } = props ?? {};

    return deleteKit(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteKitMutationResult = NonNullable<Awaited<ReturnType<typeof deleteKit>>>;

export type DeleteKitMutationError = ErrorType<void | ErrorResponse>;
export type DeleteKitMutationVariables = { id: number };

/** @summary Delete entity from KitsRepuestos */
export const useDeleteKit = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext> => {
  return useMutation(getDeleteKitMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in KitsRepuestos
 */
export const updateKit = (
  id: number,
  kit: BodyType<Kit>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/KitsRepuestos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: kit,
      signal,
    },
    options,
  );
};

export const getUpdateKitMutationKey = () => ['updateKit'] as const;

export const getUpdateKitMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext> => {
  const mutationKey = getUpdateKitMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateKit>>, UpdateKitMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return updateKit(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateKitMutationResult = NonNullable<Awaited<ReturnType<typeof updateKit>>>;
export type UpdateKitMutationBody = BodyType<Kit>;
export type UpdateKitMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateKitMutationVariables = { id: number; data: BodyType<Kit> };

/** @summary Update entity in KitsRepuestos */
export const useUpdateKit = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext> => {
  return useMutation(getUpdateKitMutationOptions(options), queryClient);
};
/**
 * @summary Get Marca from KitsRepuestos
 */
export const kitsRepuestosGetMarca = (
  id: number,
  params?: KitsRepuestosGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>({ url: `/simaveh/KitsRepuestos(${id})/Marca`, method: 'GET', params, signal }, options);
};

export const getKitsRepuestosGetMarcaQueryKey = (id: number, params?: KitsRepuestosGetMarcaParams) => {
  return [`/simaveh/KitsRepuestos(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getKitsRepuestosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: KitsRepuestosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getKitsRepuestosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>> = ({ signal }) =>
    kitsRepuestosGetMarca(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type KitsRepuestosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>>;
export type KitsRepuestosGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from KitsRepuestos */
export function useKitsRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | KitsRepuestosGetMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
          TError,
          Awaited<ReturnType<typeof kitsRepuestosGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from KitsRepuestos */
export function useKitsRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: KitsRepuestosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
          TError,
          Awaited<ReturnType<typeof kitsRepuestosGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from KitsRepuestos */
export function useKitsRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: KitsRepuestosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from KitsRepuestos */
export function useKitsRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: KitsRepuestosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getKitsRepuestosGetMarcaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Repuestos from KitsRepuestos
 */
export const kitsRepuestosListRepuestos = (
  id: number,
  params?: KitsRepuestosListRepuestosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RepuestoCollectionResponseResponse>(
    { url: `/simaveh/KitsRepuestos(${id})/Repuestos`, method: 'GET', params, signal },
    options,
  );
};

export const getKitsRepuestosListRepuestosQueryKey = (id: number, params?: KitsRepuestosListRepuestosParams) => {
  return [`/simaveh/KitsRepuestos(${id})/Repuestos`, ...(params ? [params] : [])] as const;
};

export const getKitsRepuestosListRepuestosQueryOptions = <
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: KitsRepuestosListRepuestosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getKitsRepuestosListRepuestosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>> = ({ signal }) =>
    kitsRepuestosListRepuestos(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type KitsRepuestosListRepuestosQueryResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>>;
export type KitsRepuestosListRepuestosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Repuestos from KitsRepuestos */
export function useKitsRepuestosListRepuestos<
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | KitsRepuestosListRepuestosParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
          TError,
          Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Repuestos from KitsRepuestos */
export function useKitsRepuestosListRepuestos<
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: KitsRepuestosListRepuestosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
          TError,
          Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Repuestos from KitsRepuestos */
export function useKitsRepuestosListRepuestos<
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: KitsRepuestosListRepuestosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Repuestos from KitsRepuestos */
export function useKitsRepuestosListRepuestos<
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: KitsRepuestosListRepuestosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getKitsRepuestosListRepuestosQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Kit.
 */
export const kitsRepuestosDeleteRef = (
  id: number,
  navigationProperty: 'Repuestos',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getKitsRepuestosDeleteRefMutationKey = () => ['kitsRepuestosDeleteRef'] as const;

export const getKitsRepuestosDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
    TError,
    KitsRepuestosDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
  TError,
  KitsRepuestosDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
    KitsRepuestosDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return kitsRepuestosDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>>;

export type KitsRepuestosDeleteRefMutationError = ErrorType<void>;
export type KitsRepuestosDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Repuestos';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Kit. */
export const useKitsRepuestosDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
      TError,
      KitsRepuestosDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
  TError,
  KitsRepuestosDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getKitsRepuestosDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Kit.
 */
export const kitsRepuestosUpdateRef = (
  id: number,
  navigationProperty: 'Marca',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getKitsRepuestosUpdateRefMutationKey = () => ['kitsRepuestosUpdateRef'] as const;

export const getKitsRepuestosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
    TError,
    KitsRepuestosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
  TError,
  KitsRepuestosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
    KitsRepuestosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return kitsRepuestosUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>>;
export type KitsRepuestosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type KitsRepuestosUpdateRefMutationError = ErrorType<void>;
export type KitsRepuestosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Kit. */
export const useKitsRepuestosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
      TError,
      KitsRepuestosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
  TError,
  KitsRepuestosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getKitsRepuestosUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Kit.
 */
export const kitsRepuestosCreateRef = (
  id: number,
  navigationProperty: 'Repuestos',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getKitsRepuestosCreateRefMutationKey = () => ['kitsRepuestosCreateRef'] as const;

export const getKitsRepuestosCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
    TError,
    KitsRepuestosCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
  TError,
  KitsRepuestosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
    KitsRepuestosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return kitsRepuestosCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosCreateRef>>>;
export type KitsRepuestosCreateRefMutationBody = BodyType<ReferenceCreate>;
export type KitsRepuestosCreateRefMutationError = ErrorType<void>;
export type KitsRepuestosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Repuestos';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Kit. */
export const useKitsRepuestosCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
      TError,
      KitsRepuestosCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
  TError,
  KitsRepuestosCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getKitsRepuestosCreateRefMutationOptions(options), queryClient);
};
