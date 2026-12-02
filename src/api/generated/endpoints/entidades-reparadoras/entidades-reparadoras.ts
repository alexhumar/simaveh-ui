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
  Direccion,
  EntidadReparadora,
  EntidadReparadoraCollectionResponseResponse,
  EntidadesReparadorasGetDireccionParams,
  EntidadesReparadorasListReparadoresParams,
  EntidadesReparadorasListServiciosReparadoresParams,
  ErrorResponse,
  ErroresValidacion,
  GetEntidadReparadoraParams,
  ListEntidadReparadoraParams,
  ReferenceCreate,
  ReferenceUpdate,
  ReparadorCollectionResponseResponse,
  ServicioReparadorCollectionResponseResponse,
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
 * @summary Get entities from EntidadesReparadoras
 */
export const listEntidadReparadora = (
  params?: ListEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadoraCollectionResponseResponse>(
    { url: `/simaveh/EntidadesReparadoras`, method: 'GET', params, signal },
    options,
  );
};

export const getListEntidadReparadoraQueryKey = (params?: ListEntidadReparadoraParams) => {
  return [`/simaveh/EntidadesReparadoras`, ...(params ? [params] : [])] as const;
};

export const getListEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListEntidadReparadoraQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listEntidadReparadora>>> = ({ signal }) =>
    listEntidadReparadora(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listEntidadReparadora>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof listEntidadReparadora>>>;
export type ListEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from EntidadesReparadoras */
export function useListEntidadReparadora<
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListEntidadReparadoraParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof listEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from EntidadesReparadoras */
export function useListEntidadReparadora<
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof listEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from EntidadesReparadoras */
export function useListEntidadReparadora<
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from EntidadesReparadoras */
export function useListEntidadReparadora<
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListEntidadReparadoraQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to EntidadesReparadoras
 */
export const createEntidadReparadora = (
  entidadReparadora: BodyType<EntidadReparadora>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadora>(
    {
      url: `/simaveh/EntidadesReparadoras`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: entidadReparadora,
      signal,
    },
    options,
  );
};

export const getCreateEntidadReparadoraMutationKey = () => ['createEntidadReparadora'] as const;

export const getCreateEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createEntidadReparadora>>,
    TError,
    CreateEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createEntidadReparadora>>,
  TError,
  CreateEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getCreateEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createEntidadReparadora>>,
    CreateEntidadReparadoraMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createEntidadReparadora(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof createEntidadReparadora>>>;
export type CreateEntidadReparadoraMutationBody = BodyType<EntidadReparadora>;
export type CreateEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateEntidadReparadoraMutationVariables = { data: BodyType<EntidadReparadora> };

/** @summary Add new entity to EntidadesReparadoras */
export const useCreateEntidadReparadora = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createEntidadReparadora>>,
      TError,
      CreateEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createEntidadReparadora>>,
  TError,
  CreateEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getCreateEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from EntidadesReparadoras by key
 */
export const getEntidadReparadora = (
  id: number,
  params?: GetEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadora>(
    { url: `/simaveh/EntidadesReparadoras(${id})`, method: 'GET', params, signal },
    options,
  );
};

export const getGetEntidadReparadoraQueryKey = (id: number, params?: GetEntidadReparadoraParams) => {
  return [`/simaveh/EntidadesReparadoras(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getEntidadReparadora>>> = ({ signal }) =>
    getEntidadReparadora(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getEntidadReparadora>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof getEntidadReparadora>>>;
export type GetEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from EntidadesReparadoras by key */
export function useGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetEntidadReparadoraParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof getEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from EntidadesReparadoras by key */
export function useGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof getEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from EntidadesReparadoras by key */
export function useGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from EntidadesReparadoras by key */
export function useGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetEntidadReparadoraParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetEntidadReparadoraQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a EntidadReparadora existente (todas sus propiedades).
 */
export const replaceEntidadReparadora = (
  id: number,
  entidadReparadora: BodyType<EntidadReparadora>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: entidadReparadora,
      signal,
    },
    options,
  );
};

export const getReplaceEntidadReparadoraMutationKey = () => ['replaceEntidadReparadora'] as const;

export const getReplaceEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceEntidadReparadora>>,
    TError,
    ReplaceEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceEntidadReparadora>>,
  TError,
  ReplaceEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceEntidadReparadora>>,
    ReplaceEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceEntidadReparadora(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof replaceEntidadReparadora>>>;
export type ReplaceEntidadReparadoraMutationBody = BodyType<EntidadReparadora>;
export type ReplaceEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceEntidadReparadoraMutationVariables = { id: number; data: BodyType<EntidadReparadora> };

/** @summary Reemplaza un/a EntidadReparadora existente (todas sus propiedades). */
export const useReplaceEntidadReparadora = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceEntidadReparadora>>,
      TError,
      ReplaceEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceEntidadReparadora>>,
  TError,
  ReplaceEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getReplaceEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from EntidadesReparadoras
 */
export const deleteEntidadReparadora = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/EntidadesReparadoras(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteEntidadReparadoraMutationKey = () => ['deleteEntidadReparadora'] as const;

export const getDeleteEntidadReparadoraMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteEntidadReparadora>>,
    TError,
    DeleteEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteEntidadReparadora>>,
  TError,
  DeleteEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteEntidadReparadora>>,
    DeleteEntidadReparadoraMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteEntidadReparadora(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof deleteEntidadReparadora>>>;

export type DeleteEntidadReparadoraMutationError = ErrorType<void | ErrorResponse>;
export type DeleteEntidadReparadoraMutationVariables = { id: number };

/** @summary Delete entity from EntidadesReparadoras */
export const useDeleteEntidadReparadora = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteEntidadReparadora>>,
      TError,
      DeleteEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteEntidadReparadora>>,
  TError,
  DeleteEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getDeleteEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in EntidadesReparadoras
 */
export const updateEntidadReparadora = (
  id: number,
  entidadReparadora: BodyType<EntidadReparadora>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: entidadReparadora,
      signal,
    },
    options,
  );
};

export const getUpdateEntidadReparadoraMutationKey = () => ['updateEntidadReparadora'] as const;

export const getUpdateEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateEntidadReparadora>>,
    TError,
    UpdateEntidadReparadoraMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateEntidadReparadora>>,
  TError,
  UpdateEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateEntidadReparadoraMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateEntidadReparadora>>,
    UpdateEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateEntidadReparadora(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof updateEntidadReparadora>>>;
export type UpdateEntidadReparadoraMutationBody = BodyType<EntidadReparadora>;
export type UpdateEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateEntidadReparadoraMutationVariables = { id: number; data: BodyType<EntidadReparadora> };

/** @summary Update entity in EntidadesReparadoras */
export const useUpdateEntidadReparadora = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateEntidadReparadora>>,
      TError,
      UpdateEntidadReparadoraMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateEntidadReparadora>>,
  TError,
  UpdateEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getUpdateEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Get Direccion from EntidadesReparadoras
 */
export const entidadesReparadorasGetDireccion = (
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Direccion>(
    { url: `/simaveh/EntidadesReparadoras(${id})/Direccion`, method: 'GET', params, signal },
    options,
  );
};

export const getEntidadesReparadorasGetDireccionQueryKey = (
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
) => {
  return [`/simaveh/EntidadesReparadoras(${id})/Direccion`, ...(params ? [params] : [])] as const;
};

export const getEntidadesReparadorasGetDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getEntidadesReparadorasGetDireccionQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>> = ({ signal }) =>
    entidadesReparadorasGetDireccion(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type EntidadesReparadorasGetDireccionQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>
>;
export type EntidadesReparadorasGetDireccionQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Direccion from EntidadesReparadoras */
export function useEntidadesReparadorasGetDireccion<
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | EntidadesReparadorasGetDireccionParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
          TError,
          Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Direccion from EntidadesReparadoras */
export function useEntidadesReparadorasGetDireccion<
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
          TError,
          Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Direccion from EntidadesReparadoras */
export function useEntidadesReparadorasGetDireccion<
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Direccion from EntidadesReparadoras */
export function useEntidadesReparadorasGetDireccion<
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasGetDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getEntidadesReparadorasGetDireccionQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Reparadores from EntidadesReparadoras
 */
export const entidadesReparadorasListReparadores = (
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ReparadorCollectionResponseResponse>(
    { url: `/simaveh/EntidadesReparadoras(${id})/Reparadores`, method: 'GET', params, signal },
    options,
  );
};

export const getEntidadesReparadorasListReparadoresQueryKey = (
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
) => {
  return [`/simaveh/EntidadesReparadoras(${id})/Reparadores`, ...(params ? [params] : [])] as const;
};

export const getEntidadesReparadorasListReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getEntidadesReparadorasListReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>> = ({ signal }) =>
    entidadesReparadorasListReparadores(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type EntidadesReparadorasListReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>
>;
export type EntidadesReparadorasListReparadoresQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Reparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | EntidadesReparadorasListReparadoresParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
          TError,
          Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Reparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
          TError,
          Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Reparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Reparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasListReparadoresParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getEntidadesReparadorasListReparadoresQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get ServiciosReparadores from EntidadesReparadoras
 */
export const entidadesReparadorasListServiciosReparadores = (
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparadorCollectionResponseResponse>(
    { url: `/simaveh/EntidadesReparadoras(${id})/ServiciosReparadores`, method: 'GET', params, signal },
    options,
  );
};

export const getEntidadesReparadorasListServiciosReparadoresQueryKey = (
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
) => {
  return [`/simaveh/EntidadesReparadoras(${id})/ServiciosReparadores`, ...(params ? [params] : [])] as const;
};

export const getEntidadesReparadorasListServiciosReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getEntidadesReparadorasListServiciosReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>> = ({
    signal,
  }) => entidadesReparadorasListServiciosReparadores(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type EntidadesReparadorasListServiciosReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>
>;
export type EntidadesReparadorasListServiciosReparadoresQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get ServiciosReparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListServiciosReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | EntidadesReparadorasListServiciosReparadoresParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
          TError,
          Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServiciosReparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListServiciosReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
          TError,
          Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServiciosReparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListServiciosReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get ServiciosReparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListServiciosReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: EntidadesReparadorasListServiciosReparadoresParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getEntidadesReparadorasListServiciosReparadoresQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de EntidadReparadora.
 */
export const entidadesReparadorasDeleteRef = (
  id: number,
  navigationProperty: 'Reparadores' | 'ServiciosReparadores',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}(${idRelacionado})/$ref`,
      method: 'DELETE',
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasDeleteRefMutationKey = () => ['entidadesReparadorasDeleteRef'] as const;

export const getEntidadesReparadorasDeleteRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
    TError,
    EntidadesReparadorasDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
  TError,
  EntidadesReparadorasDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
    EntidadesReparadorasDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return entidadesReparadorasDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasDeleteRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>
>;

export type EntidadesReparadorasDeleteRefMutationError = ErrorType<void>;
export type EntidadesReparadorasDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Reparadores' | 'ServiciosReparadores';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de EntidadReparadora. */
export const useEntidadesReparadorasDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
      TError,
      EntidadesReparadorasDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
  TError,
  EntidadesReparadorasDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getEntidadesReparadorasDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de EntidadReparadora.
 */
export const entidadesReparadorasUpdateRef = (
  id: number,
  navigationProperty: 'Direccion' | 'TipoEntidadReparadora',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasUpdateRefMutationKey = () => ['entidadesReparadorasUpdateRef'] as const;

export const getEntidadesReparadorasUpdateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
    TError,
    EntidadesReparadorasUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
  TError,
  EntidadesReparadorasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
    EntidadesReparadorasUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return entidadesReparadorasUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>
>;
export type EntidadesReparadorasUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type EntidadesReparadorasUpdateRefMutationError = ErrorType<void>;
export type EntidadesReparadorasUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Direccion' | 'TipoEntidadReparadora';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de EntidadReparadora. */
export const useEntidadesReparadorasUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
      TError,
      EntidadesReparadorasUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
  TError,
  EntidadesReparadorasUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getEntidadesReparadorasUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de EntidadReparadora.
 */
export const entidadesReparadorasCreateRef = (
  id: number,
  navigationProperty: 'Reparadores' | 'ServiciosReparadores',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getEntidadesReparadorasCreateRefMutationKey = () => ['entidadesReparadorasCreateRef'] as const;

export const getEntidadesReparadorasCreateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
    TError,
    EntidadesReparadorasCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
  TError,
  EntidadesReparadorasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
    EntidadesReparadorasCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return entidadesReparadorasCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>
>;
export type EntidadesReparadorasCreateRefMutationBody = BodyType<ReferenceCreate>;
export type EntidadesReparadorasCreateRefMutationError = ErrorType<void>;
export type EntidadesReparadorasCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Reparadores' | 'ServiciosReparadores';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de EntidadReparadora. */
export const useEntidadesReparadorasCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
      TError,
      EntidadesReparadorasCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
  TError,
  EntidadesReparadorasCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getEntidadesReparadorasCreateRefMutationOptions(options), queryClient);
};
