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
  GetGrupoModeloParams,
  GrupoModelo,
  GrupoModeloCollectionResponseResponse,
  GruposModeloGetMarcaParams,
  ListGrupoModeloParams,
  Marca,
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
 * @summary Get entities from GruposModelo
 */
export const listGrupoModelo = (
  params?: ListGrupoModeloParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<GrupoModeloCollectionResponseResponse>(
    { url: `/simaveh/GruposModelo`, method: 'GET', params, signal },
    options,
  );
};

export const getListGrupoModeloQueryKey = (params?: ListGrupoModeloParams) => {
  return [`/simaveh/GruposModelo`, ...(params ? [params] : [])] as const;
};

export const getListGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListGrupoModeloQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listGrupoModelo>>> = ({ signal }) =>
    listGrupoModelo(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listGrupoModelo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListGrupoModeloQueryResult = NonNullable<Awaited<ReturnType<typeof listGrupoModelo>>>;
export type ListGrupoModeloQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from GruposModelo */
export function useListGrupoModelo<
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListGrupoModeloParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listGrupoModelo>>,
          TError,
          Awaited<ReturnType<typeof listGrupoModelo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from GruposModelo */
export function useListGrupoModelo<
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listGrupoModelo>>,
          TError,
          Awaited<ReturnType<typeof listGrupoModelo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from GruposModelo */
export function useListGrupoModelo<
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from GruposModelo */
export function useListGrupoModelo<
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListGrupoModeloQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to GruposModelo
 */
export const createGrupoModelo = (
  grupoModelo: BodyType<GrupoModelo>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<GrupoModelo>(
    {
      url: `/simaveh/GruposModelo`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: grupoModelo,
      signal,
    },
    options,
  );
};

export const getCreateGrupoModeloMutationKey = () => ['createGrupoModelo'] as const;

export const getCreateGrupoModeloMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createGrupoModelo>>,
    TError,
    CreateGrupoModeloMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createGrupoModelo>>,
  TError,
  CreateGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getCreateGrupoModeloMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createGrupoModelo>>,
    CreateGrupoModeloMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createGrupoModelo(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof createGrupoModelo>>>;
export type CreateGrupoModeloMutationBody = BodyType<GrupoModelo>;
export type CreateGrupoModeloMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateGrupoModeloMutationVariables = { data: BodyType<GrupoModelo> };

/** @summary Add new entity to GruposModelo */
export const useCreateGrupoModelo = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createGrupoModelo>>,
      TError,
      CreateGrupoModeloMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createGrupoModelo>>,
  TError,
  CreateGrupoModeloMutationVariables,
  TContext
> => {
  return useMutation(getCreateGrupoModeloMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from GruposModelo by key
 */
export const getGrupoModelo = (
  id: number,
  params?: GetGrupoModeloParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<GrupoModelo>({ url: `/simaveh/GruposModelo(${id})`, method: 'GET', params, signal }, options);
};

export const getGetGrupoModeloQueryKey = (id: number, params?: GetGrupoModeloParams) => {
  return [`/simaveh/GruposModelo(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetGrupoModeloQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getGrupoModelo>>> = ({ signal }) =>
    getGrupoModelo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getGrupoModelo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetGrupoModeloQueryResult = NonNullable<Awaited<ReturnType<typeof getGrupoModelo>>>;
export type GetGrupoModeloQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from GruposModelo by key */
export function useGetGrupoModelo<
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetGrupoModeloParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getGrupoModelo>>,
          TError,
          Awaited<ReturnType<typeof getGrupoModelo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from GruposModelo by key */
export function useGetGrupoModelo<
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getGrupoModelo>>,
          TError,
          Awaited<ReturnType<typeof getGrupoModelo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from GruposModelo by key */
export function useGetGrupoModelo<
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from GruposModelo by key */
export function useGetGrupoModelo<
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetGrupoModeloParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetGrupoModeloQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a GrupoModelo existente (todas sus propiedades).
 */
export const replaceGrupoModelo = (
  id: number,
  grupoModelo: BodyType<GrupoModelo>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/GruposModelo(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: grupoModelo,
      signal,
    },
    options,
  );
};

export const getReplaceGrupoModeloMutationKey = () => ['replaceGrupoModelo'] as const;

export const getReplaceGrupoModeloMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceGrupoModelo>>,
    TError,
    ReplaceGrupoModeloMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceGrupoModelo>>,
  TError,
  ReplaceGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceGrupoModeloMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceGrupoModelo>>,
    ReplaceGrupoModeloMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceGrupoModelo(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof replaceGrupoModelo>>>;
export type ReplaceGrupoModeloMutationBody = BodyType<GrupoModelo>;
export type ReplaceGrupoModeloMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceGrupoModeloMutationVariables = { id: number; data: BodyType<GrupoModelo> };

/** @summary Reemplaza un/a GrupoModelo existente (todas sus propiedades). */
export const useReplaceGrupoModelo = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceGrupoModelo>>,
      TError,
      ReplaceGrupoModeloMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceGrupoModelo>>,
  TError,
  ReplaceGrupoModeloMutationVariables,
  TContext
> => {
  return useMutation(getReplaceGrupoModeloMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from GruposModelo
 */
export const deleteGrupoModelo = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/GruposModelo(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteGrupoModeloMutationKey = () => ['deleteGrupoModelo'] as const;

export const getDeleteGrupoModeloMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteGrupoModelo>>,
    TError,
    DeleteGrupoModeloMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteGrupoModelo>>,
  TError,
  DeleteGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteGrupoModeloMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteGrupoModelo>>,
    DeleteGrupoModeloMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteGrupoModelo(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof deleteGrupoModelo>>>;

export type DeleteGrupoModeloMutationError = ErrorType<void | ErrorResponse>;
export type DeleteGrupoModeloMutationVariables = { id: number };

/** @summary Delete entity from GruposModelo */
export const useDeleteGrupoModelo = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteGrupoModelo>>,
      TError,
      DeleteGrupoModeloMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteGrupoModelo>>,
  TError,
  DeleteGrupoModeloMutationVariables,
  TContext
> => {
  return useMutation(getDeleteGrupoModeloMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in GruposModelo
 */
export const updateGrupoModelo = (
  id: number,
  grupoModelo: BodyType<GrupoModelo>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/GruposModelo(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: grupoModelo,
      signal,
    },
    options,
  );
};

export const getUpdateGrupoModeloMutationKey = () => ['updateGrupoModelo'] as const;

export const getUpdateGrupoModeloMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateGrupoModelo>>,
    TError,
    UpdateGrupoModeloMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateGrupoModelo>>,
  TError,
  UpdateGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateGrupoModeloMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateGrupoModelo>>,
    UpdateGrupoModeloMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateGrupoModelo(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof updateGrupoModelo>>>;
export type UpdateGrupoModeloMutationBody = BodyType<GrupoModelo>;
export type UpdateGrupoModeloMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateGrupoModeloMutationVariables = { id: number; data: BodyType<GrupoModelo> };

/** @summary Update entity in GruposModelo */
export const useUpdateGrupoModelo = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateGrupoModelo>>,
      TError,
      UpdateGrupoModeloMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateGrupoModelo>>,
  TError,
  UpdateGrupoModeloMutationVariables,
  TContext
> => {
  return useMutation(getUpdateGrupoModeloMutationOptions(options), queryClient);
};
/**
 * @summary Get Marca from GruposModelo
 */
export const gruposModeloGetMarca = (
  id: number,
  params?: GruposModeloGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>({ url: `/simaveh/GruposModelo(${id})/Marca`, method: 'GET', params, signal }, options);
};

export const getGruposModeloGetMarcaQueryKey = (id: number, params?: GruposModeloGetMarcaParams) => {
  return [`/simaveh/GruposModelo(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getGruposModeloGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GruposModeloGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGruposModeloGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof gruposModeloGetMarca>>> = ({ signal }) =>
    gruposModeloGetMarca(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof gruposModeloGetMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GruposModeloGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof gruposModeloGetMarca>>>;
export type GruposModeloGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from GruposModelo */
export function useGruposModeloGetMarca<
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GruposModeloGetMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof gruposModeloGetMarca>>,
          TError,
          Awaited<ReturnType<typeof gruposModeloGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from GruposModelo */
export function useGruposModeloGetMarca<
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GruposModeloGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof gruposModeloGetMarca>>,
          TError,
          Awaited<ReturnType<typeof gruposModeloGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from GruposModelo */
export function useGruposModeloGetMarca<
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GruposModeloGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from GruposModelo */
export function useGruposModeloGetMarca<
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GruposModeloGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGruposModeloGetMarcaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de GrupoModelo.
 */
export const gruposModeloUpdateRef = (
  id: number,
  navigationProperty: 'Marca',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/GruposModelo(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getGruposModeloUpdateRefMutationKey = () => ['gruposModeloUpdateRef'] as const;

export const getGruposModeloUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
    TError,
    GruposModeloUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
  TError,
  GruposModeloUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getGruposModeloUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
    GruposModeloUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return gruposModeloUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type GruposModeloUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof gruposModeloUpdateRef>>>;
export type GruposModeloUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type GruposModeloUpdateRefMutationError = ErrorType<void>;
export type GruposModeloUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de GrupoModelo. */
export const useGruposModeloUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
      TError,
      GruposModeloUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
  TError,
  GruposModeloUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getGruposModeloUpdateRefMutationOptions(options), queryClient);
};
