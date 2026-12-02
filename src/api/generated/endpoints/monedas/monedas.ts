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
  GetMonedaParams,
  ListMonedaParams,
  Moneda,
  MonedaCollectionResponseResponse,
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
 * @summary Get entities from Monedas
 */
export const listMoneda = (
  params?: ListMonedaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MonedaCollectionResponseResponse>(
    { url: `/simaveh/Monedas`, method: 'GET', params, signal },
    options,
  );
};

export const getListMonedaQueryKey = (params?: ListMonedaParams) => {
  return [`/simaveh/Monedas`, ...(params ? [params] : [])] as const;
};

export const getListMonedaQueryOptions = <
  TData = Awaited<ReturnType<typeof listMoneda>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListMonedaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListMonedaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMoneda>>> = ({ signal }) =>
    listMoneda(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listMoneda>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListMonedaQueryResult = NonNullable<Awaited<ReturnType<typeof listMoneda>>>;
export type ListMonedaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Monedas */
export function useListMoneda<TData = Awaited<ReturnType<typeof listMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  params: undefined | ListMonedaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listMoneda>>,
          TError,
          Awaited<ReturnType<typeof listMoneda>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Monedas */
export function useListMoneda<TData = Awaited<ReturnType<typeof listMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListMonedaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listMoneda>>,
          TError,
          Awaited<ReturnType<typeof listMoneda>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Monedas */
export function useListMoneda<TData = Awaited<ReturnType<typeof listMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListMonedaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Monedas */
export function useListMoneda<TData = Awaited<ReturnType<typeof listMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListMonedaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListMonedaQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Monedas
 */
export const createMoneda = (
  moneda: BodyType<Moneda>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    { url: `/simaveh/Monedas`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: moneda, signal },
    options,
  );
};

export const getCreateMonedaMutationKey = () => ['createMoneda'] as const;

export const getCreateMonedaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createMoneda>>,
    TError,
    CreateMonedaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createMoneda>>, TError, CreateMonedaMutationVariables, TContext> => {
  const mutationKey = getCreateMonedaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createMoneda>>, CreateMonedaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createMoneda(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof createMoneda>>>;
export type CreateMonedaMutationBody = BodyType<Moneda>;
export type CreateMonedaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateMonedaMutationVariables = { data: BodyType<Moneda> };

/** @summary Add new entity to Monedas */
export const useCreateMoneda = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createMoneda>>,
      TError,
      CreateMonedaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createMoneda>>, TError, CreateMonedaMutationVariables, TContext> => {
  return useMutation(getCreateMonedaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Monedas by key
 */
export const getMoneda = (
  id: string,
  params?: GetMonedaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>({ url: `/simaveh/Monedas('${id}')`, method: 'GET', params, signal }, options);
};

export const getGetMonedaQueryKey = (id: string, params?: GetMonedaParams) => {
  return [`/simaveh/Monedas('${id}')`, ...(params ? [params] : [])] as const;
};

export const getGetMonedaQueryOptions = <
  TData = Awaited<ReturnType<typeof getMoneda>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetMonedaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetMonedaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMoneda>>> = ({ signal }) =>
    getMoneda(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getMoneda>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetMonedaQueryResult = NonNullable<Awaited<ReturnType<typeof getMoneda>>>;
export type GetMonedaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Monedas by key */
export function useGetMoneda<TData = Awaited<ReturnType<typeof getMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  id: string,
  params: undefined | GetMonedaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getMoneda>>, TError, Awaited<ReturnType<typeof getMoneda>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Monedas by key */
export function useGetMoneda<TData = Awaited<ReturnType<typeof getMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  id: string,
  params?: GetMonedaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getMoneda>>,
          TError,
          Awaited<ReturnType<typeof getMoneda>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Monedas by key */
export function useGetMoneda<TData = Awaited<ReturnType<typeof getMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  id: string,
  params?: GetMonedaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Monedas by key */
export function useGetMoneda<TData = Awaited<ReturnType<typeof getMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  id: string,
  params?: GetMonedaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetMonedaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Moneda existente (todas sus propiedades).
 */
export const replaceMoneda = (
  id: string,
  moneda: BodyType<Moneda>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Monedas('${id}')`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: moneda,
      signal,
    },
    options,
  );
};

export const getReplaceMonedaMutationKey = () => ['replaceMoneda'] as const;

export const getReplaceMonedaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceMoneda>>,
    TError,
    ReplaceMonedaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceMoneda>>, TError, ReplaceMonedaMutationVariables, TContext> => {
  const mutationKey = getReplaceMonedaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceMoneda>>, ReplaceMonedaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceMoneda(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceMoneda>>>;
export type ReplaceMonedaMutationBody = BodyType<Moneda>;
export type ReplaceMonedaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceMonedaMutationVariables = { id: string; data: BodyType<Moneda> };

/** @summary Reemplaza un/a Moneda existente (todas sus propiedades). */
export const useReplaceMoneda = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceMoneda>>,
      TError,
      ReplaceMonedaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replaceMoneda>>, TError, ReplaceMonedaMutationVariables, TContext> => {
  return useMutation(getReplaceMonedaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Monedas
 */
export const deleteMoneda = (id: string, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Monedas('${id}')`, method: 'DELETE', signal }, options);
};

export const getDeleteMonedaMutationKey = () => ['deleteMoneda'] as const;

export const getDeleteMonedaMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteMoneda>>,
    TError,
    DeleteMonedaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteMoneda>>, TError, DeleteMonedaMutationVariables, TContext> => {
  const mutationKey = getDeleteMonedaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteMoneda>>, DeleteMonedaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteMoneda(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMoneda>>>;

export type DeleteMonedaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteMonedaMutationVariables = { id: string };

/** @summary Delete entity from Monedas */
export const useDeleteMoneda = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteMoneda>>,
      TError,
      DeleteMonedaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteMoneda>>, TError, DeleteMonedaMutationVariables, TContext> => {
  return useMutation(getDeleteMonedaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Monedas
 */
export const updateMoneda = (
  id: string,
  moneda: BodyType<Moneda>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Monedas('${id}')`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: moneda,
      signal,
    },
    options,
  );
};

export const getUpdateMonedaMutationKey = () => ['updateMoneda'] as const;

export const getUpdateMonedaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateMoneda>>,
    TError,
    UpdateMonedaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updateMoneda>>, TError, UpdateMonedaMutationVariables, TContext> => {
  const mutationKey = getUpdateMonedaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateMoneda>>, UpdateMonedaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateMoneda(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof updateMoneda>>>;
export type UpdateMonedaMutationBody = BodyType<Moneda>;
export type UpdateMonedaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateMonedaMutationVariables = { id: string; data: BodyType<Moneda> };

/** @summary Update entity in Monedas */
export const useUpdateMoneda = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateMoneda>>,
      TError,
      UpdateMonedaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateMoneda>>, TError, UpdateMonedaMutationVariables, TContext> => {
  return useMutation(getUpdateMonedaMutationOptions(options), queryClient);
};
