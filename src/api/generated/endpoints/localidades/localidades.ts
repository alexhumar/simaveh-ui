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
  GetLocalidadParams,
  ListLocalidadParams,
  Localidad,
  LocalidadCollectionResponseResponse,
  LocalidadesGetPartidoParams,
  Partido,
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
 * @summary Get entities from Localidades
 */
export const listLocalidad = (
  params?: ListLocalidadParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<LocalidadCollectionResponseResponse>(
    { url: `/simaveh/Localidades`, method: 'GET', params, signal },
    options,
  );
};

export const getListLocalidadQueryKey = (params?: ListLocalidadParams) => {
  return [`/simaveh/Localidades`, ...(params ? [params] : [])] as const;
};

export const getListLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListLocalidadParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListLocalidadQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listLocalidad>>> = ({ signal }) =>
    listLocalidad(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listLocalidad>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof listLocalidad>>>;
export type ListLocalidadQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Localidades */
export function useListLocalidad<
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListLocalidadParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listLocalidad>>,
          TError,
          Awaited<ReturnType<typeof listLocalidad>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Localidades */
export function useListLocalidad<
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListLocalidadParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listLocalidad>>,
          TError,
          Awaited<ReturnType<typeof listLocalidad>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Localidades */
export function useListLocalidad<
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListLocalidadParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Localidades */
export function useListLocalidad<
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListLocalidadParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListLocalidadQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Localidades
 */
export const createLocalidad = (
  localidad: BodyType<Localidad>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Localidad>(
    {
      url: `/simaveh/Localidades`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: localidad,
      signal,
    },
    options,
  );
};

export const getCreateLocalidadMutationKey = () => ['createLocalidad'] as const;

export const getCreateLocalidadMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createLocalidad>>,
    TError,
    CreateLocalidadMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createLocalidad>>,
  TError,
  CreateLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getCreateLocalidadMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createLocalidad>>, CreateLocalidadMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createLocalidad(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof createLocalidad>>>;
export type CreateLocalidadMutationBody = BodyType<Localidad>;
export type CreateLocalidadMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateLocalidadMutationVariables = { data: BodyType<Localidad> };

/** @summary Add new entity to Localidades */
export const useCreateLocalidad = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createLocalidad>>,
      TError,
      CreateLocalidadMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createLocalidad>>,
  TError,
  CreateLocalidadMutationVariables,
  TContext
> => {
  return useMutation(getCreateLocalidadMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Localidades by key
 */
export const getLocalidad = (
  id: number,
  params?: GetLocalidadParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Localidad>({ url: `/simaveh/Localidades(${id})`, method: 'GET', params, signal }, options);
};

export const getGetLocalidadQueryKey = (id: number, params?: GetLocalidadParams) => {
  return [`/simaveh/Localidades(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetLocalidadParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetLocalidadQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getLocalidad>>> = ({ signal }) =>
    getLocalidad(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getLocalidad>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof getLocalidad>>>;
export type GetLocalidadQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Localidades by key */
export function useGetLocalidad<
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetLocalidadParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getLocalidad>>,
          TError,
          Awaited<ReturnType<typeof getLocalidad>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Localidades by key */
export function useGetLocalidad<
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetLocalidadParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getLocalidad>>,
          TError,
          Awaited<ReturnType<typeof getLocalidad>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Localidades by key */
export function useGetLocalidad<
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetLocalidadParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Localidades by key */
export function useGetLocalidad<
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetLocalidadParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetLocalidadQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Localidad existente (todas sus propiedades).
 */
export const replaceLocalidad = (
  id: number,
  localidad: BodyType<Localidad>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Localidades(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: localidad,
      signal,
    },
    options,
  );
};

export const getReplaceLocalidadMutationKey = () => ['replaceLocalidad'] as const;

export const getReplaceLocalidadMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceLocalidad>>,
    TError,
    ReplaceLocalidadMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceLocalidad>>,
  TError,
  ReplaceLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceLocalidadMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceLocalidad>>,
    ReplaceLocalidadMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceLocalidad(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof replaceLocalidad>>>;
export type ReplaceLocalidadMutationBody = BodyType<Localidad>;
export type ReplaceLocalidadMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceLocalidadMutationVariables = { id: number; data: BodyType<Localidad> };

/** @summary Reemplaza un/a Localidad existente (todas sus propiedades). */
export const useReplaceLocalidad = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceLocalidad>>,
      TError,
      ReplaceLocalidadMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceLocalidad>>,
  TError,
  ReplaceLocalidadMutationVariables,
  TContext
> => {
  return useMutation(getReplaceLocalidadMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Localidades
 */
export const deleteLocalidad = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Localidades(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteLocalidadMutationKey = () => ['deleteLocalidad'] as const;

export const getDeleteLocalidadMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteLocalidad>>,
    TError,
    DeleteLocalidadMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteLocalidad>>,
  TError,
  DeleteLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteLocalidadMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteLocalidad>>, DeleteLocalidadMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteLocalidad(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof deleteLocalidad>>>;

export type DeleteLocalidadMutationError = ErrorType<void | ErrorResponse>;
export type DeleteLocalidadMutationVariables = { id: number };

/** @summary Delete entity from Localidades */
export const useDeleteLocalidad = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteLocalidad>>,
      TError,
      DeleteLocalidadMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteLocalidad>>,
  TError,
  DeleteLocalidadMutationVariables,
  TContext
> => {
  return useMutation(getDeleteLocalidadMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Localidades
 */
export const updateLocalidad = (
  id: number,
  localidad: BodyType<Localidad>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Localidades(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: localidad,
      signal,
    },
    options,
  );
};

export const getUpdateLocalidadMutationKey = () => ['updateLocalidad'] as const;

export const getUpdateLocalidadMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateLocalidad>>,
    TError,
    UpdateLocalidadMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateLocalidad>>,
  TError,
  UpdateLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateLocalidadMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateLocalidad>>, UpdateLocalidadMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateLocalidad(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof updateLocalidad>>>;
export type UpdateLocalidadMutationBody = BodyType<Localidad>;
export type UpdateLocalidadMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateLocalidadMutationVariables = { id: number; data: BodyType<Localidad> };

/** @summary Update entity in Localidades */
export const useUpdateLocalidad = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateLocalidad>>,
      TError,
      UpdateLocalidadMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateLocalidad>>,
  TError,
  UpdateLocalidadMutationVariables,
  TContext
> => {
  return useMutation(getUpdateLocalidadMutationOptions(options), queryClient);
};
/**
 * @summary Get Partido from Localidades
 */
export const localidadesGetPartido = (
  id: number,
  params?: LocalidadesGetPartidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Partido>({ url: `/simaveh/Localidades(${id})/Partido`, method: 'GET', params, signal }, options);
};

export const getLocalidadesGetPartidoQueryKey = (id: number, params?: LocalidadesGetPartidoParams) => {
  return [`/simaveh/Localidades(${id})/Partido`, ...(params ? [params] : [])] as const;
};

export const getLocalidadesGetPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: LocalidadesGetPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getLocalidadesGetPartidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof localidadesGetPartido>>> = ({ signal }) =>
    localidadesGetPartido(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof localidadesGetPartido>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type LocalidadesGetPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof localidadesGetPartido>>>;
export type LocalidadesGetPartidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Partido from Localidades */
export function useLocalidadesGetPartido<
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | LocalidadesGetPartidoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof localidadesGetPartido>>,
          TError,
          Awaited<ReturnType<typeof localidadesGetPartido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Partido from Localidades */
export function useLocalidadesGetPartido<
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: LocalidadesGetPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof localidadesGetPartido>>,
          TError,
          Awaited<ReturnType<typeof localidadesGetPartido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Partido from Localidades */
export function useLocalidadesGetPartido<
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: LocalidadesGetPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Partido from Localidades */
export function useLocalidadesGetPartido<
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: LocalidadesGetPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getLocalidadesGetPartidoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Localidad.
 */
export const localidadesUpdateRef = (
  id: number,
  navigationProperty: 'Partido',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Localidades(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getLocalidadesUpdateRefMutationKey = () => ['localidadesUpdateRef'] as const;

export const getLocalidadesUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof localidadesUpdateRef>>,
    TError,
    LocalidadesUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof localidadesUpdateRef>>,
  TError,
  LocalidadesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getLocalidadesUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof localidadesUpdateRef>>,
    LocalidadesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return localidadesUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type LocalidadesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof localidadesUpdateRef>>>;
export type LocalidadesUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type LocalidadesUpdateRefMutationError = ErrorType<void>;
export type LocalidadesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Partido';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Localidad. */
export const useLocalidadesUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof localidadesUpdateRef>>,
      TError,
      LocalidadesUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof localidadesUpdateRef>>,
  TError,
  LocalidadesUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getLocalidadesUpdateRefMutationOptions(options), queryClient);
};
