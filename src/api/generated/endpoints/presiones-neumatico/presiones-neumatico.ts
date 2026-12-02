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
  GetPresionNeumaticoParams,
  ListPresionNeumaticoParams,
  ModeloVehiculoCollectionResponseResponse,
  Neumatico,
  PresionNeumatico,
  PresionNeumaticoCollectionResponseResponse,
  PresionesNeumaticoGetNeumaticoParams,
  PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  ReferenceCreate,
  ReferenceUpdate,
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
 * @summary Get entities from PresionesNeumatico
 */
export const listPresionNeumatico = (
  params?: ListPresionNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PresionNeumaticoCollectionResponseResponse>(
    { url: `/simaveh/PresionesNeumatico`, method: 'GET', params, signal },
    options,
  );
};

export const getListPresionNeumaticoQueryKey = (params?: ListPresionNeumaticoParams) => {
  return [`/simaveh/PresionesNeumatico`, ...(params ? [params] : [])] as const;
};

export const getListPresionNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPresionNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPresionNeumaticoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPresionNeumatico>>> = ({ signal }) =>
    listPresionNeumatico(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPresionNeumatico>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListPresionNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof listPresionNeumatico>>>;
export type ListPresionNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from PresionesNeumatico */
export function useListPresionNeumatico<
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListPresionNeumaticoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listPresionNeumatico>>,
          TError,
          Awaited<ReturnType<typeof listPresionNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from PresionesNeumatico */
export function useListPresionNeumatico<
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPresionNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listPresionNeumatico>>,
          TError,
          Awaited<ReturnType<typeof listPresionNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from PresionesNeumatico */
export function useListPresionNeumatico<
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPresionNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from PresionesNeumatico */
export function useListPresionNeumatico<
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPresionNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListPresionNeumaticoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to PresionesNeumatico
 */
export const createPresionNeumatico = (
  presionNeumatico: BodyType<PresionNeumatico>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PresionNeumatico>(
    {
      url: `/simaveh/PresionesNeumatico`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: presionNeumatico,
      signal,
    },
    options,
  );
};

export const getCreatePresionNeumaticoMutationKey = () => ['createPresionNeumatico'] as const;

export const getCreatePresionNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createPresionNeumatico>>,
    TError,
    CreatePresionNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createPresionNeumatico>>,
  TError,
  CreatePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getCreatePresionNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createPresionNeumatico>>,
    CreatePresionNeumaticoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createPresionNeumatico(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof createPresionNeumatico>>>;
export type CreatePresionNeumaticoMutationBody = BodyType<PresionNeumatico>;
export type CreatePresionNeumaticoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePresionNeumaticoMutationVariables = { data: BodyType<PresionNeumatico> };

/** @summary Add new entity to PresionesNeumatico */
export const useCreatePresionNeumatico = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPresionNeumatico>>,
      TError,
      CreatePresionNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createPresionNeumatico>>,
  TError,
  CreatePresionNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getCreatePresionNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from PresionesNeumatico by key
 */
export const getPresionNeumatico = (
  id: number,
  params?: GetPresionNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PresionNeumatico>(
    { url: `/simaveh/PresionesNeumatico(${id})`, method: 'GET', params, signal },
    options,
  );
};

export const getGetPresionNeumaticoQueryKey = (id: number, params?: GetPresionNeumaticoParams) => {
  return [`/simaveh/PresionesNeumatico(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPresionNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPresionNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPresionNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPresionNeumatico>>> = ({ signal }) =>
    getPresionNeumatico(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getPresionNeumatico>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetPresionNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof getPresionNeumatico>>>;
export type GetPresionNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from PresionesNeumatico by key */
export function useGetPresionNeumatico<
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetPresionNeumaticoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getPresionNeumatico>>,
          TError,
          Awaited<ReturnType<typeof getPresionNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from PresionesNeumatico by key */
export function useGetPresionNeumatico<
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPresionNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getPresionNeumatico>>,
          TError,
          Awaited<ReturnType<typeof getPresionNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from PresionesNeumatico by key */
export function useGetPresionNeumatico<
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPresionNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from PresionesNeumatico by key */
export function useGetPresionNeumatico<
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPresionNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetPresionNeumaticoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a PresionNeumatico existente (todas sus propiedades).
 */
export const replacePresionNeumatico = (
  id: number,
  presionNeumatico: BodyType<PresionNeumatico>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: presionNeumatico,
      signal,
    },
    options,
  );
};

export const getReplacePresionNeumaticoMutationKey = () => ['replacePresionNeumatico'] as const;

export const getReplacePresionNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePresionNeumatico>>,
    TError,
    ReplacePresionNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replacePresionNeumatico>>,
  TError,
  ReplacePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePresionNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replacePresionNeumatico>>,
    ReplacePresionNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replacePresionNeumatico(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof replacePresionNeumatico>>>;
export type ReplacePresionNeumaticoMutationBody = BodyType<PresionNeumatico>;
export type ReplacePresionNeumaticoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePresionNeumaticoMutationVariables = { id: number; data: BodyType<PresionNeumatico> };

/** @summary Reemplaza un/a PresionNeumatico existente (todas sus propiedades). */
export const useReplacePresionNeumatico = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePresionNeumatico>>,
      TError,
      ReplacePresionNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replacePresionNeumatico>>,
  TError,
  ReplacePresionNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getReplacePresionNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from PresionesNeumatico
 */
export const deletePresionNeumatico = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/PresionesNeumatico(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePresionNeumaticoMutationKey = () => ['deletePresionNeumatico'] as const;

export const getDeletePresionNeumaticoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deletePresionNeumatico>>,
    TError,
    DeletePresionNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deletePresionNeumatico>>,
  TError,
  DeletePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getDeletePresionNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deletePresionNeumatico>>,
    DeletePresionNeumaticoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deletePresionNeumatico(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof deletePresionNeumatico>>>;

export type DeletePresionNeumaticoMutationError = ErrorType<void | ErrorResponse>;
export type DeletePresionNeumaticoMutationVariables = { id: number };

/** @summary Delete entity from PresionesNeumatico */
export const useDeletePresionNeumatico = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePresionNeumatico>>,
      TError,
      DeletePresionNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deletePresionNeumatico>>,
  TError,
  DeletePresionNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getDeletePresionNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in PresionesNeumatico
 */
export const updatePresionNeumatico = (
  id: number,
  presionNeumatico: BodyType<PresionNeumatico>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: presionNeumatico,
      signal,
    },
    options,
  );
};

export const getUpdatePresionNeumaticoMutationKey = () => ['updatePresionNeumatico'] as const;

export const getUpdatePresionNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updatePresionNeumatico>>,
    TError,
    UpdatePresionNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updatePresionNeumatico>>,
  TError,
  UpdatePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdatePresionNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updatePresionNeumatico>>,
    UpdatePresionNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updatePresionNeumatico(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof updatePresionNeumatico>>>;
export type UpdatePresionNeumaticoMutationBody = BodyType<PresionNeumatico>;
export type UpdatePresionNeumaticoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePresionNeumaticoMutationVariables = { id: number; data: BodyType<PresionNeumatico> };

/** @summary Update entity in PresionesNeumatico */
export const useUpdatePresionNeumatico = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePresionNeumatico>>,
      TError,
      UpdatePresionNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updatePresionNeumatico>>,
  TError,
  UpdatePresionNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getUpdatePresionNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Get Neumatico from PresionesNeumatico
 */
export const presionesNeumaticoGetNeumatico = (
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Neumatico>(
    { url: `/simaveh/PresionesNeumatico(${id})/Neumatico`, method: 'GET', params, signal },
    options,
  );
};

export const getPresionesNeumaticoGetNeumaticoQueryKey = (
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
) => {
  return [`/simaveh/PresionesNeumatico(${id})/Neumatico`, ...(params ? [params] : [])] as const;
};

export const getPresionesNeumaticoGetNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPresionesNeumaticoGetNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>> = ({ signal }) =>
    presionesNeumaticoGetNeumatico(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type PresionesNeumaticoGetNeumaticoQueryResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>
>;
export type PresionesNeumaticoGetNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Neumatico from PresionesNeumatico */
export function usePresionesNeumaticoGetNeumatico<
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | PresionesNeumaticoGetNeumaticoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
          TError,
          Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Neumatico from PresionesNeumatico */
export function usePresionesNeumaticoGetNeumatico<
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
          TError,
          Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Neumatico from PresionesNeumatico */
export function usePresionesNeumaticoGetNeumatico<
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Neumatico from PresionesNeumatico */
export function usePresionesNeumaticoGetNeumatico<
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PresionesNeumaticoGetNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getPresionesNeumaticoGetNeumaticoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get RecomendacionesModeloVehiculo from PresionesNeumatico
 */
export const presionesNeumaticoListRecomendacionesModeloVehiculo = (
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    { url: `/simaveh/PresionesNeumatico(${id})/RecomendacionesModeloVehiculo`, method: 'GET', params, signal },
    options,
  );
};

export const getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryKey = (
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
) => {
  return [`/simaveh/PresionesNeumatico(${id})/RecomendacionesModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>> = ({
    signal,
  }) => presionesNeumaticoListRecomendacionesModeloVehiculo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type PresionesNeumaticoListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>
>;
export type PresionesNeumaticoListRecomendacionesModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RecomendacionesModeloVehiculo from PresionesNeumatico */
export function usePresionesNeumaticoListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from PresionesNeumatico */
export function usePresionesNeumaticoListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from PresionesNeumatico */
export function usePresionesNeumaticoListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from PresionesNeumatico */
export function usePresionesNeumaticoListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de PresionNeumatico.
 */
export const presionesNeumaticoDeleteRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}(${idRelacionado})/$ref`,
      method: 'DELETE',
      signal,
    },
    options,
  );
};

export const getPresionesNeumaticoDeleteRefMutationKey = () => ['presionesNeumaticoDeleteRef'] as const;

export const getPresionesNeumaticoDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
    TError,
    PresionesNeumaticoDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
  TError,
  PresionesNeumaticoDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
    PresionesNeumaticoDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return presionesNeumaticoDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoDeleteRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>
>;

export type PresionesNeumaticoDeleteRefMutationError = ErrorType<void>;
export type PresionesNeumaticoDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de PresionNeumatico. */
export const usePresionesNeumaticoDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
      TError,
      PresionesNeumaticoDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
  TError,
  PresionesNeumaticoDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getPresionesNeumaticoDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de PresionNeumatico.
 */
export const presionesNeumaticoUpdateRef = (
  id: number,
  navigationProperty: 'Neumatico',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getPresionesNeumaticoUpdateRefMutationKey = () => ['presionesNeumaticoUpdateRef'] as const;

export const getPresionesNeumaticoUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
    TError,
    PresionesNeumaticoUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
  TError,
  PresionesNeumaticoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
    PresionesNeumaticoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return presionesNeumaticoUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>
>;
export type PresionesNeumaticoUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type PresionesNeumaticoUpdateRefMutationError = ErrorType<void>;
export type PresionesNeumaticoUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Neumatico';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de PresionNeumatico. */
export const usePresionesNeumaticoUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
      TError,
      PresionesNeumaticoUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
  TError,
  PresionesNeumaticoUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getPresionesNeumaticoUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de PresionNeumatico.
 */
export const presionesNeumaticoCreateRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getPresionesNeumaticoCreateRefMutationKey = () => ['presionesNeumaticoCreateRef'] as const;

export const getPresionesNeumaticoCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
    TError,
    PresionesNeumaticoCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
  TError,
  PresionesNeumaticoCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
    PresionesNeumaticoCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return presionesNeumaticoCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>
>;
export type PresionesNeumaticoCreateRefMutationBody = BodyType<ReferenceCreate>;
export type PresionesNeumaticoCreateRefMutationError = ErrorType<void>;
export type PresionesNeumaticoCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de PresionNeumatico. */
export const usePresionesNeumaticoCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
      TError,
      PresionesNeumaticoCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
  TError,
  PresionesNeumaticoCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getPresionesNeumaticoCreateRefMutationOptions(options), queryClient);
};
