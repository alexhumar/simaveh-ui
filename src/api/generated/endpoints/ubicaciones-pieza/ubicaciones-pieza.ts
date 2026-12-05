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
  GetUbicacionPiezaParams,
  ListUbicacionPiezaParams,
  UbicacionPieza,
  UbicacionPiezaCollectionResponseResponse,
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
 * @summary Get entities from UbicacionesPieza
 */
export const listUbicacionPieza = (
  params?: ListUbicacionPiezaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<UbicacionPiezaCollectionResponseResponse>(
    { url: `/simaveh/UbicacionesPieza`, method: 'GET', params, signal },
    options,
  );
};

export const getListUbicacionPiezaQueryKey = (params?: ListUbicacionPiezaParams) => {
  return [`/simaveh/UbicacionesPieza`, ...(params ? [params] : [])] as const;
};

export const getListUbicacionPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListUbicacionPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListUbicacionPiezaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listUbicacionPieza>>> = ({ signal }) =>
    listUbicacionPieza(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listUbicacionPieza>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListUbicacionPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof listUbicacionPieza>>>;
export type ListUbicacionPiezaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from UbicacionesPieza */
export function useListUbicacionPieza<
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListUbicacionPiezaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listUbicacionPieza>>,
          TError,
          Awaited<ReturnType<typeof listUbicacionPieza>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from UbicacionesPieza */
export function useListUbicacionPieza<
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListUbicacionPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listUbicacionPieza>>,
          TError,
          Awaited<ReturnType<typeof listUbicacionPieza>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from UbicacionesPieza */
export function useListUbicacionPieza<
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListUbicacionPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from UbicacionesPieza */
export function useListUbicacionPieza<
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListUbicacionPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListUbicacionPiezaQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to UbicacionesPieza
 */
export const createUbicacionPieza = (
  ubicacionPieza: BodyType<UbicacionPieza>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<UbicacionPieza>(
    {
      url: `/simaveh/UbicacionesPieza`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: ubicacionPieza,
      signal,
    },
    options,
  );
};

export const getCreateUbicacionPiezaMutationKey = () => ['createUbicacionPieza'] as const;

export const getCreateUbicacionPiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createUbicacionPieza>>,
    TError,
    CreateUbicacionPiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createUbicacionPieza>>,
  TError,
  CreateUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateUbicacionPiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createUbicacionPieza>>,
    CreateUbicacionPiezaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createUbicacionPieza(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof createUbicacionPieza>>>;
export type CreateUbicacionPiezaMutationBody = BodyType<UbicacionPieza>;
export type CreateUbicacionPiezaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateUbicacionPiezaMutationVariables = { data: BodyType<UbicacionPieza> };

/** @summary Add new entity to UbicacionesPieza */
export const useCreateUbicacionPieza = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createUbicacionPieza>>,
      TError,
      CreateUbicacionPiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createUbicacionPieza>>,
  TError,
  CreateUbicacionPiezaMutationVariables,
  TContext
> => {
  return useMutation(getCreateUbicacionPiezaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from UbicacionesPieza by key
 */
export const getUbicacionPieza = (
  id: string,
  params?: GetUbicacionPiezaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<UbicacionPieza>(
    { url: `/simaveh/UbicacionesPieza('${id}')`, method: 'GET', params, signal },
    options,
  );
};

export const getGetUbicacionPiezaQueryKey = (id: string, params?: GetUbicacionPiezaParams) => {
  return [`/simaveh/UbicacionesPieza('${id}')`, ...(params ? [params] : [])] as const;
};

export const getGetUbicacionPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetUbicacionPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetUbicacionPiezaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getUbicacionPieza>>> = ({ signal }) =>
    getUbicacionPieza(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getUbicacionPieza>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetUbicacionPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof getUbicacionPieza>>>;
export type GetUbicacionPiezaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from UbicacionesPieza by key */
export function useGetUbicacionPieza<
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params: undefined | GetUbicacionPiezaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getUbicacionPieza>>,
          TError,
          Awaited<ReturnType<typeof getUbicacionPieza>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from UbicacionesPieza by key */
export function useGetUbicacionPieza<
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetUbicacionPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getUbicacionPieza>>,
          TError,
          Awaited<ReturnType<typeof getUbicacionPieza>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from UbicacionesPieza by key */
export function useGetUbicacionPieza<
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetUbicacionPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from UbicacionesPieza by key */
export function useGetUbicacionPieza<
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetUbicacionPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetUbicacionPiezaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a UbicacionPieza existente (todas sus propiedades).
 */
export const replaceUbicacionPieza = (
  id: string,
  ubicacionPieza: BodyType<UbicacionPieza>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/UbicacionesPieza('${id}')`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: ubicacionPieza,
      signal,
    },
    options,
  );
};

export const getReplaceUbicacionPiezaMutationKey = () => ['replaceUbicacionPieza'] as const;

export const getReplaceUbicacionPiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceUbicacionPieza>>,
    TError,
    ReplaceUbicacionPiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceUbicacionPieza>>,
  TError,
  ReplaceUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceUbicacionPiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceUbicacionPieza>>,
    ReplaceUbicacionPiezaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceUbicacionPieza(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceUbicacionPieza>>>;
export type ReplaceUbicacionPiezaMutationBody = BodyType<UbicacionPieza>;
export type ReplaceUbicacionPiezaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceUbicacionPiezaMutationVariables = { id: string; data: BodyType<UbicacionPieza> };

/** @summary Reemplaza un/a UbicacionPieza existente (todas sus propiedades). */
export const useReplaceUbicacionPieza = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceUbicacionPieza>>,
      TError,
      ReplaceUbicacionPiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceUbicacionPieza>>,
  TError,
  ReplaceUbicacionPiezaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceUbicacionPiezaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from UbicacionesPieza
 */
export const deleteUbicacionPieza = (
  id: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/UbicacionesPieza('${id}')`, method: 'DELETE', signal }, options);
};

export const getDeleteUbicacionPiezaMutationKey = () => ['deleteUbicacionPieza'] as const;

export const getDeleteUbicacionPiezaMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteUbicacionPieza>>,
    TError,
    DeleteUbicacionPiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteUbicacionPieza>>,
  TError,
  DeleteUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteUbicacionPiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteUbicacionPieza>>,
    DeleteUbicacionPiezaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteUbicacionPieza(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteUbicacionPieza>>>;

export type DeleteUbicacionPiezaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteUbicacionPiezaMutationVariables = { id: string };

/** @summary Delete entity from UbicacionesPieza */
export const useDeleteUbicacionPieza = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteUbicacionPieza>>,
      TError,
      DeleteUbicacionPiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteUbicacionPieza>>,
  TError,
  DeleteUbicacionPiezaMutationVariables,
  TContext
> => {
  return useMutation(getDeleteUbicacionPiezaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in UbicacionesPieza
 */
export const updateUbicacionPieza = (
  id: string,
  ubicacionPieza: BodyType<UbicacionPieza>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/UbicacionesPieza('${id}')`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: ubicacionPieza,
      signal,
    },
    options,
  );
};

export const getUpdateUbicacionPiezaMutationKey = () => ['updateUbicacionPieza'] as const;

export const getUpdateUbicacionPiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateUbicacionPieza>>,
    TError,
    UpdateUbicacionPiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateUbicacionPieza>>,
  TError,
  UpdateUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateUbicacionPiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateUbicacionPieza>>,
    UpdateUbicacionPiezaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateUbicacionPieza(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof updateUbicacionPieza>>>;
export type UpdateUbicacionPiezaMutationBody = BodyType<UbicacionPieza>;
export type UpdateUbicacionPiezaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateUbicacionPiezaMutationVariables = { id: string; data: BodyType<UbicacionPieza> };

/** @summary Update entity in UbicacionesPieza */
export const useUpdateUbicacionPieza = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateUbicacionPieza>>,
      TError,
      UpdateUbicacionPiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateUbicacionPieza>>,
  TError,
  UpdateUbicacionPiezaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateUbicacionPiezaMutationOptions(options), queryClient);
};
