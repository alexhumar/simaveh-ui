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
  Automovil,
  AutomovilCollectionResponseResponse,
  AutomovilesGetUsuarioParams,
  AutomovilesListServiciosReparadoresParams,
  ErrorResponse,
  ErroresValidacion,
  GetAutomovilParams,
  ListAutomovilParams,
  ReferenceCreate,
  ReferenceUpdate,
  ServicioReparador,
  ServicioReparadorCollectionResponseResponse,
  Usuario,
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
 * @summary Get entities from Automoviles
 */
export const listAutomovil = (
  params?: ListAutomovilParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<AutomovilCollectionResponseResponse>(
    { url: `/simaveh/Automoviles`, method: 'GET', params, signal },
    options,
  );
};

export const getListAutomovilQueryKey = (params?: ListAutomovilParams) => {
  return [`/simaveh/Automoviles`, ...(params ? [params] : [])] as const;
};

export const getListAutomovilQueryOptions = <
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListAutomovilParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListAutomovilQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listAutomovil>>> = ({ signal }) =>
    listAutomovil(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listAutomovil>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListAutomovilQueryResult = NonNullable<Awaited<ReturnType<typeof listAutomovil>>>;
export type ListAutomovilQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Automoviles */
export function useListAutomovil<
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListAutomovilParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listAutomovil>>,
          TError,
          Awaited<ReturnType<typeof listAutomovil>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Automoviles */
export function useListAutomovil<
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListAutomovilParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listAutomovil>>,
          TError,
          Awaited<ReturnType<typeof listAutomovil>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Automoviles */
export function useListAutomovil<
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListAutomovilParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Automoviles */
export function useListAutomovil<
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListAutomovilParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListAutomovilQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Automoviles
 */
export const createAutomovil = (
  automovil: BodyType<Automovil>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Automovil>(
    {
      url: `/simaveh/Automoviles`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: automovil,
      signal,
    },
    options,
  );
};

export const getCreateAutomovilMutationKey = () => ['createAutomovil'] as const;

export const getCreateAutomovilMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createAutomovil>>,
    TError,
    CreateAutomovilMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createAutomovil>>,
  TError,
  CreateAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getCreateAutomovilMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createAutomovil>>, CreateAutomovilMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createAutomovil(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof createAutomovil>>>;
export type CreateAutomovilMutationBody = BodyType<Automovil>;
export type CreateAutomovilMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateAutomovilMutationVariables = { data: BodyType<Automovil> };

/** @summary Add new entity to Automoviles */
export const useCreateAutomovil = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createAutomovil>>,
      TError,
      CreateAutomovilMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createAutomovil>>,
  TError,
  CreateAutomovilMutationVariables,
  TContext
> => {
  return useMutation(getCreateAutomovilMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Automoviles by key
 */
export const getAutomovil = (
  id: number,
  params?: GetAutomovilParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Automovil>({ url: `/simaveh/Automoviles(${id})`, method: 'GET', params, signal }, options);
};

export const getGetAutomovilQueryKey = (id: number, params?: GetAutomovilParams) => {
  return [`/simaveh/Automoviles(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetAutomovilQueryOptions = <
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetAutomovilParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetAutomovilQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getAutomovil>>> = ({ signal }) =>
    getAutomovil(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getAutomovil>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetAutomovilQueryResult = NonNullable<Awaited<ReturnType<typeof getAutomovil>>>;
export type GetAutomovilQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Automoviles by key */
export function useGetAutomovil<
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetAutomovilParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getAutomovil>>,
          TError,
          Awaited<ReturnType<typeof getAutomovil>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Automoviles by key */
export function useGetAutomovil<
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetAutomovilParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getAutomovil>>,
          TError,
          Awaited<ReturnType<typeof getAutomovil>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Automoviles by key */
export function useGetAutomovil<
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetAutomovilParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Automoviles by key */
export function useGetAutomovil<
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetAutomovilParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetAutomovilQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Automovil existente (todas sus propiedades).
 */
export const replaceAutomovil = (
  id: number,
  automovil: BodyType<Automovil>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Automoviles(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: automovil,
      signal,
    },
    options,
  );
};

export const getReplaceAutomovilMutationKey = () => ['replaceAutomovil'] as const;

export const getReplaceAutomovilMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceAutomovil>>,
    TError,
    ReplaceAutomovilMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceAutomovil>>,
  TError,
  ReplaceAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceAutomovilMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceAutomovil>>,
    ReplaceAutomovilMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceAutomovil(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof replaceAutomovil>>>;
export type ReplaceAutomovilMutationBody = BodyType<Automovil>;
export type ReplaceAutomovilMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceAutomovilMutationVariables = { id: number; data: BodyType<Automovil> };

/** @summary Reemplaza un/a Automovil existente (todas sus propiedades). */
export const useReplaceAutomovil = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceAutomovil>>,
      TError,
      ReplaceAutomovilMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceAutomovil>>,
  TError,
  ReplaceAutomovilMutationVariables,
  TContext
> => {
  return useMutation(getReplaceAutomovilMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Automoviles
 */
export const deleteAutomovil = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Automoviles(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteAutomovilMutationKey = () => ['deleteAutomovil'] as const;

export const getDeleteAutomovilMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteAutomovil>>,
    TError,
    DeleteAutomovilMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteAutomovil>>,
  TError,
  DeleteAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteAutomovilMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteAutomovil>>, DeleteAutomovilMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteAutomovil(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAutomovil>>>;

export type DeleteAutomovilMutationError = ErrorType<void | ErrorResponse>;
export type DeleteAutomovilMutationVariables = { id: number };

/** @summary Delete entity from Automoviles */
export const useDeleteAutomovil = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteAutomovil>>,
      TError,
      DeleteAutomovilMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteAutomovil>>,
  TError,
  DeleteAutomovilMutationVariables,
  TContext
> => {
  return useMutation(getDeleteAutomovilMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Automoviles
 */
export const updateAutomovil = (
  id: number,
  automovil: BodyType<Automovil>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Automoviles(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: automovil,
      signal,
    },
    options,
  );
};

export const getUpdateAutomovilMutationKey = () => ['updateAutomovil'] as const;

export const getUpdateAutomovilMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateAutomovil>>,
    TError,
    UpdateAutomovilMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateAutomovil>>,
  TError,
  UpdateAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateAutomovilMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateAutomovil>>, UpdateAutomovilMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateAutomovil(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof updateAutomovil>>>;
export type UpdateAutomovilMutationBody = BodyType<Automovil>;
export type UpdateAutomovilMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateAutomovilMutationVariables = { id: number; data: BodyType<Automovil> };

/** @summary Update entity in Automoviles */
export const useUpdateAutomovil = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateAutomovil>>,
      TError,
      UpdateAutomovilMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateAutomovil>>,
  TError,
  UpdateAutomovilMutationVariables,
  TContext
> => {
  return useMutation(getUpdateAutomovilMutationOptions(options), queryClient);
};
/**
 * @summary Get ServiciosReparadores from Automoviles
 */
export const automovilesListServiciosReparadores = (
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparadorCollectionResponseResponse>(
    { url: `/simaveh/Automoviles(${id})/ServiciosReparadores`, method: 'GET', params, signal },
    options,
  );
};

export const getAutomovilesListServiciosReparadoresQueryKey = (
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
) => {
  return [`/simaveh/Automoviles(${id})/ServiciosReparadores`, ...(params ? [params] : [])] as const;
};

export const getAutomovilesListServiciosReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getAutomovilesListServiciosReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>> = ({ signal }) =>
    automovilesListServiciosReparadores(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type AutomovilesListServiciosReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof automovilesListServiciosReparadores>>
>;
export type AutomovilesListServiciosReparadoresQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get ServiciosReparadores from Automoviles */
export function useAutomovilesListServiciosReparadores<
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | AutomovilesListServiciosReparadoresParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
          TError,
          Awaited<ReturnType<typeof automovilesListServiciosReparadores>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServiciosReparadores from Automoviles */
export function useAutomovilesListServiciosReparadores<
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
          TError,
          Awaited<ReturnType<typeof automovilesListServiciosReparadores>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServiciosReparadores from Automoviles */
export function useAutomovilesListServiciosReparadores<
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServiciosReparadores from Automoviles */
export function useAutomovilesListServiciosReparadores<
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AutomovilesListServiciosReparadoresParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getAutomovilesListServiciosReparadoresQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Crea un elemento de ServiciosReparadores ya vinculado a este/a Automovil.
 */
export const automovilesCreateServiciosReparadores = (
  id: number,
  servicioReparador: BodyType<ServicioReparador>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparador>(
    {
      url: `/simaveh/Automoviles(${id})/ServiciosReparadores`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: servicioReparador,
      signal,
    },
    options,
  );
};

export const getAutomovilesCreateServiciosReparadoresMutationKey = () =>
  ['automovilesCreateServiciosReparadores'] as const;

export const getAutomovilesCreateServiciosReparadoresMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
    TError,
    AutomovilesCreateServiciosReparadoresMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
  TError,
  AutomovilesCreateServiciosReparadoresMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesCreateServiciosReparadoresMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
    AutomovilesCreateServiciosReparadoresMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return automovilesCreateServiciosReparadores(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesCreateServiciosReparadoresMutationResult = NonNullable<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>
>;
export type AutomovilesCreateServiciosReparadoresMutationBody = BodyType<ServicioReparador>;
export type AutomovilesCreateServiciosReparadoresMutationError = ErrorType<ErroresValidacion | void>;
export type AutomovilesCreateServiciosReparadoresMutationVariables = { id: number; data: BodyType<ServicioReparador> };

/** @summary Crea un elemento de ServiciosReparadores ya vinculado a este/a Automovil. */
export const useAutomovilesCreateServiciosReparadores = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
      TError,
      AutomovilesCreateServiciosReparadoresMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
  TError,
  AutomovilesCreateServiciosReparadoresMutationVariables,
  TContext
> => {
  return useMutation(getAutomovilesCreateServiciosReparadoresMutationOptions(options), queryClient);
};
/**
 * @summary Get Usuario from Automoviles
 */
export const automovilesGetUsuario = (
  id: number,
  params?: AutomovilesGetUsuarioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Usuario>({ url: `/simaveh/Automoviles(${id})/Usuario`, method: 'GET', params, signal }, options);
};

export const getAutomovilesGetUsuarioQueryKey = (id: number, params?: AutomovilesGetUsuarioParams) => {
  return [`/simaveh/Automoviles(${id})/Usuario`, ...(params ? [params] : [])] as const;
};

export const getAutomovilesGetUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AutomovilesGetUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getAutomovilesGetUsuarioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof automovilesGetUsuario>>> = ({ signal }) =>
    automovilesGetUsuario(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof automovilesGetUsuario>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type AutomovilesGetUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof automovilesGetUsuario>>>;
export type AutomovilesGetUsuarioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Usuario from Automoviles */
export function useAutomovilesGetUsuario<
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | AutomovilesGetUsuarioParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof automovilesGetUsuario>>,
          TError,
          Awaited<ReturnType<typeof automovilesGetUsuario>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Usuario from Automoviles */
export function useAutomovilesGetUsuario<
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AutomovilesGetUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof automovilesGetUsuario>>,
          TError,
          Awaited<ReturnType<typeof automovilesGetUsuario>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Usuario from Automoviles */
export function useAutomovilesGetUsuario<
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AutomovilesGetUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Usuario from Automoviles */
export function useAutomovilesGetUsuario<
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AutomovilesGetUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getAutomovilesGetUsuarioQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Automovil.
 */
export const automovilesUpdateRef = (
  id: number,
  navigationProperty: 'ModeloVehiculo' | 'Usuario',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Automoviles(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getAutomovilesUpdateRefMutationKey = () => ['automovilesUpdateRef'] as const;

export const getAutomovilesUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof automovilesUpdateRef>>,
    TError,
    AutomovilesUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof automovilesUpdateRef>>,
  TError,
  AutomovilesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesUpdateRef>>,
    AutomovilesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return automovilesUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof automovilesUpdateRef>>>;
export type AutomovilesUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type AutomovilesUpdateRefMutationError = ErrorType<void>;
export type AutomovilesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'ModeloVehiculo' | 'Usuario';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Automovil. */
export const useAutomovilesUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof automovilesUpdateRef>>,
      TError,
      AutomovilesUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof automovilesUpdateRef>>,
  TError,
  AutomovilesUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getAutomovilesUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Automovil.
 */
export const automovilesCreateRef = (
  id: number,
  navigationProperty: 'ServiciosReparadores',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Automoviles(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getAutomovilesCreateRefMutationKey = () => ['automovilesCreateRef'] as const;

export const getAutomovilesCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof automovilesCreateRef>>,
    TError,
    AutomovilesCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof automovilesCreateRef>>,
  TError,
  AutomovilesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesCreateRef>>,
    AutomovilesCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return automovilesCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof automovilesCreateRef>>>;
export type AutomovilesCreateRefMutationBody = BodyType<ReferenceCreate>;
export type AutomovilesCreateRefMutationError = ErrorType<void>;
export type AutomovilesCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'ServiciosReparadores';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Automovil. */
export const useAutomovilesCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof automovilesCreateRef>>,
      TError,
      AutomovilesCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof automovilesCreateRef>>,
  TError,
  AutomovilesCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getAutomovilesCreateRefMutationOptions(options), queryClient);
};
