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
  Fluido,
  FluidoCollectionResponseResponse,
  GetFluidoParams,
  ListFluidoParams,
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
 * @summary Get entities from Fluidos
 */
export const listFluido = (
  params?: ListFluidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FluidoCollectionResponseResponse>(
    { url: `/simaveh/Fluidos`, method: 'GET', params, signal },
    options,
  );
};

export const getListFluidoQueryKey = (params?: ListFluidoParams) => {
  return [`/simaveh/Fluidos`, ...(params ? [params] : [])] as const;
};

export const getListFluidoQueryOptions = <
  TData = Awaited<ReturnType<typeof listFluido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListFluidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListFluidoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listFluido>>> = ({ signal }) =>
    listFluido(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listFluido>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListFluidoQueryResult = NonNullable<Awaited<ReturnType<typeof listFluido>>>;
export type ListFluidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Fluidos */
export function useListFluido<TData = Awaited<ReturnType<typeof listFluido>>, TError = ErrorType<void | ErrorResponse>>(
  params: undefined | ListFluidoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listFluido>>,
          TError,
          Awaited<ReturnType<typeof listFluido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Fluidos */
export function useListFluido<TData = Awaited<ReturnType<typeof listFluido>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListFluidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listFluido>>,
          TError,
          Awaited<ReturnType<typeof listFluido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Fluidos */
export function useListFluido<TData = Awaited<ReturnType<typeof listFluido>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListFluidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Fluidos */
export function useListFluido<TData = Awaited<ReturnType<typeof listFluido>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListFluidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListFluidoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Fluidos
 */
export const createFluido = (
  fluido: BodyType<Fluido>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Fluido>(
    { url: `/simaveh/Fluidos`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: fluido, signal },
    options,
  );
};

export const getCreateFluidoMutationKey = () => ['createFluido'] as const;

export const getCreateFluidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createFluido>>,
    TError,
    CreateFluidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createFluido>>, TError, CreateFluidoMutationVariables, TContext> => {
  const mutationKey = getCreateFluidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createFluido>>, CreateFluidoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createFluido(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof createFluido>>>;
export type CreateFluidoMutationBody = BodyType<Fluido>;
export type CreateFluidoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateFluidoMutationVariables = { data: BodyType<Fluido> };

/** @summary Add new entity to Fluidos */
export const useCreateFluido = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createFluido>>,
      TError,
      CreateFluidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createFluido>>, TError, CreateFluidoMutationVariables, TContext> => {
  return useMutation(getCreateFluidoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Fluidos by key
 */
export const getFluido = (
  id: number,
  params?: GetFluidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Fluido>({ url: `/simaveh/Fluidos(${id})`, method: 'GET', params, signal }, options);
};

export const getGetFluidoQueryKey = (id: number, params?: GetFluidoParams) => {
  return [`/simaveh/Fluidos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetFluidoQueryOptions = <
  TData = Awaited<ReturnType<typeof getFluido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetFluidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetFluidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getFluido>>> = ({ signal }) =>
    getFluido(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getFluido>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetFluidoQueryResult = NonNullable<Awaited<ReturnType<typeof getFluido>>>;
export type GetFluidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Fluidos by key */
export function useGetFluido<TData = Awaited<ReturnType<typeof getFluido>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params: undefined | GetFluidoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getFluido>>, TError, Awaited<ReturnType<typeof getFluido>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Fluidos by key */
export function useGetFluido<TData = Awaited<ReturnType<typeof getFluido>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetFluidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getFluido>>,
          TError,
          Awaited<ReturnType<typeof getFluido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Fluidos by key */
export function useGetFluido<TData = Awaited<ReturnType<typeof getFluido>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetFluidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Fluidos by key */
export function useGetFluido<TData = Awaited<ReturnType<typeof getFluido>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetFluidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetFluidoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Fluido existente (todas sus propiedades).
 */
export const replaceFluido = (
  id: number,
  fluido: BodyType<Fluido>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Fluidos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: fluido,
      signal,
    },
    options,
  );
};

export const getReplaceFluidoMutationKey = () => ['replaceFluido'] as const;

export const getReplaceFluidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceFluido>>,
    TError,
    ReplaceFluidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceFluido>>, TError, ReplaceFluidoMutationVariables, TContext> => {
  const mutationKey = getReplaceFluidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceFluido>>, ReplaceFluidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceFluido(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceFluido>>>;
export type ReplaceFluidoMutationBody = BodyType<Fluido>;
export type ReplaceFluidoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceFluidoMutationVariables = { id: number; data: BodyType<Fluido> };

/** @summary Reemplaza un/a Fluido existente (todas sus propiedades). */
export const useReplaceFluido = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceFluido>>,
      TError,
      ReplaceFluidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replaceFluido>>, TError, ReplaceFluidoMutationVariables, TContext> => {
  return useMutation(getReplaceFluidoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Fluidos
 */
export const deleteFluido = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Fluidos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteFluidoMutationKey = () => ['deleteFluido'] as const;

export const getDeleteFluidoMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteFluido>>,
    TError,
    DeleteFluidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteFluido>>, TError, DeleteFluidoMutationVariables, TContext> => {
  const mutationKey = getDeleteFluidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteFluido>>, DeleteFluidoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteFluido(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteFluido>>>;

export type DeleteFluidoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteFluidoMutationVariables = { id: number };

/** @summary Delete entity from Fluidos */
export const useDeleteFluido = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteFluido>>,
      TError,
      DeleteFluidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteFluido>>, TError, DeleteFluidoMutationVariables, TContext> => {
  return useMutation(getDeleteFluidoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Fluidos
 */
export const updateFluido = (
  id: number,
  fluido: BodyType<Fluido>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Fluidos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: fluido,
      signal,
    },
    options,
  );
};

export const getUpdateFluidoMutationKey = () => ['updateFluido'] as const;

export const getUpdateFluidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateFluido>>,
    TError,
    UpdateFluidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updateFluido>>, TError, UpdateFluidoMutationVariables, TContext> => {
  const mutationKey = getUpdateFluidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateFluido>>, UpdateFluidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateFluido(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof updateFluido>>>;
export type UpdateFluidoMutationBody = BodyType<Fluido>;
export type UpdateFluidoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateFluidoMutationVariables = { id: number; data: BodyType<Fluido> };

/** @summary Update entity in Fluidos */
export const useUpdateFluido = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateFluido>>,
      TError,
      UpdateFluidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateFluido>>, TError, UpdateFluidoMutationVariables, TContext> => {
  return useMutation(getUpdateFluidoMutationOptions(options), queryClient);
};
