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
  GetPartidoParams,
  ListPartidoParams,
  LocalidadCollectionResponseResponse,
  Partido,
  PartidoCollectionResponseResponse,
  PartidosGetProvinciaParams,
  PartidosListLocalidadesParams,
  Provincia,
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
 * @summary Get entities from Partidos
 */
export const listPartido = (
  params?: ListPartidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PartidoCollectionResponseResponse>(
    { url: `/simaveh/Partidos`, method: 'GET', params, signal },
    options,
  );
};

export const getListPartidoQueryKey = (params?: ListPartidoParams) => {
  return [`/simaveh/Partidos`, ...(params ? [params] : [])] as const;
};

export const getListPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPartidoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPartido>>> = ({ signal }) =>
    listPartido(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPartido>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof listPartido>>>;
export type ListPartidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Partidos */
export function useListPartido<
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListPartidoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listPartido>>,
          TError,
          Awaited<ReturnType<typeof listPartido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Partidos */
export function useListPartido<
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listPartido>>,
          TError,
          Awaited<ReturnType<typeof listPartido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Partidos */
export function useListPartido<
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Partidos */
export function useListPartido<
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListPartidoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Partidos
 */
export const createPartido = (
  partido: BodyType<Partido>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Partido>(
    {
      url: `/simaveh/Partidos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: partido,
      signal,
    },
    options,
  );
};

export const getCreatePartidoMutationKey = () => ['createPartido'] as const;

export const getCreatePartidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createPartido>>,
    TError,
    CreatePartidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createPartido>>, TError, CreatePartidoMutationVariables, TContext> => {
  const mutationKey = getCreatePartidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPartido>>, CreatePartidoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createPartido(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof createPartido>>>;
export type CreatePartidoMutationBody = BodyType<Partido>;
export type CreatePartidoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePartidoMutationVariables = { data: BodyType<Partido> };

/** @summary Add new entity to Partidos */
export const useCreatePartido = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPartido>>,
      TError,
      CreatePartidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createPartido>>, TError, CreatePartidoMutationVariables, TContext> => {
  return useMutation(getCreatePartidoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Partidos by key
 */
export const getPartido = (
  id: number,
  params?: GetPartidoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Partido>({ url: `/simaveh/Partidos(${id})`, method: 'GET', params, signal }, options);
};

export const getGetPartidoQueryKey = (id: number, params?: GetPartidoParams) => {
  return [`/simaveh/Partidos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPartidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPartido>>> = ({ signal }) =>
    getPartido(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getPartido>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof getPartido>>>;
export type GetPartidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Partidos by key */
export function useGetPartido<TData = Awaited<ReturnType<typeof getPartido>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params: undefined | GetPartidoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getPartido>>,
          TError,
          Awaited<ReturnType<typeof getPartido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Partidos by key */
export function useGetPartido<TData = Awaited<ReturnType<typeof getPartido>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getPartido>>,
          TError,
          Awaited<ReturnType<typeof getPartido>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Partidos by key */
export function useGetPartido<TData = Awaited<ReturnType<typeof getPartido>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Partidos by key */
export function useGetPartido<TData = Awaited<ReturnType<typeof getPartido>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPartidoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetPartidoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Partido existente (todas sus propiedades).
 */
export const replacePartido = (
  id: number,
  partido: BodyType<Partido>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Partidos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: partido,
      signal,
    },
    options,
  );
};

export const getReplacePartidoMutationKey = () => ['replacePartido'] as const;

export const getReplacePartidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePartido>>,
    TError,
    ReplacePartidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replacePartido>>,
  TError,
  ReplacePartidoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePartidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePartido>>, ReplacePartidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePartido(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof replacePartido>>>;
export type ReplacePartidoMutationBody = BodyType<Partido>;
export type ReplacePartidoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePartidoMutationVariables = { id: number; data: BodyType<Partido> };

/** @summary Reemplaza un/a Partido existente (todas sus propiedades). */
export const useReplacePartido = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePartido>>,
      TError,
      ReplacePartidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replacePartido>>, TError, ReplacePartidoMutationVariables, TContext> => {
  return useMutation(getReplacePartidoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Partidos
 */
export const deletePartido = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Partidos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePartidoMutationKey = () => ['deletePartido'] as const;

export const getDeletePartidoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deletePartido>>,
    TError,
    DeletePartidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deletePartido>>, TError, DeletePartidoMutationVariables, TContext> => {
  const mutationKey = getDeletePartidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePartido>>, DeletePartidoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deletePartido(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof deletePartido>>>;

export type DeletePartidoMutationError = ErrorType<void | ErrorResponse>;
export type DeletePartidoMutationVariables = { id: number };

/** @summary Delete entity from Partidos */
export const useDeletePartido = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePartido>>,
      TError,
      DeletePartidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deletePartido>>, TError, DeletePartidoMutationVariables, TContext> => {
  return useMutation(getDeletePartidoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Partidos
 */
export const updatePartido = (
  id: number,
  partido: BodyType<Partido>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Partidos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: partido,
      signal,
    },
    options,
  );
};

export const getUpdatePartidoMutationKey = () => ['updatePartido'] as const;

export const getUpdatePartidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updatePartido>>,
    TError,
    UpdatePartidoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updatePartido>>, TError, UpdatePartidoMutationVariables, TContext> => {
  const mutationKey = getUpdatePartidoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePartido>>, UpdatePartidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updatePartido(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof updatePartido>>>;
export type UpdatePartidoMutationBody = BodyType<Partido>;
export type UpdatePartidoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePartidoMutationVariables = { id: number; data: BodyType<Partido> };

/** @summary Update entity in Partidos */
export const useUpdatePartido = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePartido>>,
      TError,
      UpdatePartidoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updatePartido>>, TError, UpdatePartidoMutationVariables, TContext> => {
  return useMutation(getUpdatePartidoMutationOptions(options), queryClient);
};
/**
 * @summary Get Localidades from Partidos
 */
export const partidosListLocalidades = (
  id: number,
  params?: PartidosListLocalidadesParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<LocalidadCollectionResponseResponse>(
    { url: `/simaveh/Partidos(${id})/Localidades`, method: 'GET', params, signal },
    options,
  );
};

export const getPartidosListLocalidadesQueryKey = (id: number, params?: PartidosListLocalidadesParams) => {
  return [`/simaveh/Partidos(${id})/Localidades`, ...(params ? [params] : [])] as const;
};

export const getPartidosListLocalidadesQueryOptions = <
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PartidosListLocalidadesParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPartidosListLocalidadesQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof partidosListLocalidades>>> = ({ signal }) =>
    partidosListLocalidades(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof partidosListLocalidades>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type PartidosListLocalidadesQueryResult = NonNullable<Awaited<ReturnType<typeof partidosListLocalidades>>>;
export type PartidosListLocalidadesQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Localidades from Partidos */
export function usePartidosListLocalidades<
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | PartidosListLocalidadesParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof partidosListLocalidades>>,
          TError,
          Awaited<ReturnType<typeof partidosListLocalidades>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Localidades from Partidos */
export function usePartidosListLocalidades<
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PartidosListLocalidadesParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof partidosListLocalidades>>,
          TError,
          Awaited<ReturnType<typeof partidosListLocalidades>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Localidades from Partidos */
export function usePartidosListLocalidades<
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PartidosListLocalidadesParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Localidades from Partidos */
export function usePartidosListLocalidades<
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PartidosListLocalidadesParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getPartidosListLocalidadesQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Provincia from Partidos
 */
export const partidosGetProvincia = (
  id: number,
  params?: PartidosGetProvinciaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Provincia>({ url: `/simaveh/Partidos(${id})/Provincia`, method: 'GET', params, signal }, options);
};

export const getPartidosGetProvinciaQueryKey = (id: number, params?: PartidosGetProvinciaParams) => {
  return [`/simaveh/Partidos(${id})/Provincia`, ...(params ? [params] : [])] as const;
};

export const getPartidosGetProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PartidosGetProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPartidosGetProvinciaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof partidosGetProvincia>>> = ({ signal }) =>
    partidosGetProvincia(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof partidosGetProvincia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type PartidosGetProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof partidosGetProvincia>>>;
export type PartidosGetProvinciaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Provincia from Partidos */
export function usePartidosGetProvincia<
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | PartidosGetProvinciaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof partidosGetProvincia>>,
          TError,
          Awaited<ReturnType<typeof partidosGetProvincia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Provincia from Partidos */
export function usePartidosGetProvincia<
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PartidosGetProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof partidosGetProvincia>>,
          TError,
          Awaited<ReturnType<typeof partidosGetProvincia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Provincia from Partidos */
export function usePartidosGetProvincia<
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PartidosGetProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Provincia from Partidos */
export function usePartidosGetProvincia<
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PartidosGetProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getPartidosGetProvinciaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Partido.
 */
export const partidosUpdateRef = (
  id: number,
  navigationProperty: 'Provincia',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Partidos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getPartidosUpdateRefMutationKey = () => ['partidosUpdateRef'] as const;

export const getPartidosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof partidosUpdateRef>>,
    TError,
    PartidosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof partidosUpdateRef>>,
  TError,
  PartidosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPartidosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof partidosUpdateRef>>,
    PartidosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return partidosUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type PartidosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof partidosUpdateRef>>>;
export type PartidosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type PartidosUpdateRefMutationError = ErrorType<void>;
export type PartidosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Provincia';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Partido. */
export const usePartidosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof partidosUpdateRef>>,
      TError,
      PartidosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof partidosUpdateRef>>,
  TError,
  PartidosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getPartidosUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Partido.
 */
export const partidosCreateRef = (
  id: number,
  navigationProperty: 'Localidades',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Partidos(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getPartidosCreateRefMutationKey = () => ['partidosCreateRef'] as const;

export const getPartidosCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof partidosCreateRef>>,
    TError,
    PartidosCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof partidosCreateRef>>,
  TError,
  PartidosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPartidosCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof partidosCreateRef>>,
    PartidosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return partidosCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type PartidosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof partidosCreateRef>>>;
export type PartidosCreateRefMutationBody = BodyType<ReferenceCreate>;
export type PartidosCreateRefMutationError = ErrorType<void>;
export type PartidosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Localidades';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Partido. */
export const usePartidosCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof partidosCreateRef>>,
      TError,
      PartidosCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof partidosCreateRef>>,
  TError,
  PartidosCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getPartidosCreateRefMutationOptions(options), queryClient);
};
