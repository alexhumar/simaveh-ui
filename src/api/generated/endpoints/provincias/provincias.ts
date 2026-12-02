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
  GetProvinciaParams,
  ListProvinciaParams,
  Pais,
  PartidoCollectionResponseResponse,
  Provincia,
  ProvinciaCollectionResponseResponse,
  ProvinciasGetPaisParams,
  ProvinciasListPartidosParams,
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
 * @summary Get entities from Provincias
 */
export const listProvincia = (
  params?: ListProvinciaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ProvinciaCollectionResponseResponse>(
    { url: `/simaveh/Provincias`, method: 'GET', params, signal },
    options,
  );
};

export const getListProvinciaQueryKey = (params?: ListProvinciaParams) => {
  return [`/simaveh/Provincias`, ...(params ? [params] : [])] as const;
};

export const getListProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListProvinciaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listProvincia>>> = ({ signal }) =>
    listProvincia(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listProvincia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof listProvincia>>>;
export type ListProvinciaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Provincias */
export function useListProvincia<
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListProvinciaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listProvincia>>,
          TError,
          Awaited<ReturnType<typeof listProvincia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Provincias */
export function useListProvincia<
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listProvincia>>,
          TError,
          Awaited<ReturnType<typeof listProvincia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Provincias */
export function useListProvincia<
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Provincias */
export function useListProvincia<
  TData = Awaited<ReturnType<typeof listProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListProvinciaQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Provincias
 */
export const createProvincia = (
  provincia: BodyType<Provincia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Provincia>(
    {
      url: `/simaveh/Provincias`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: provincia,
      signal,
    },
    options,
  );
};

export const getCreateProvinciaMutationKey = () => ['createProvincia'] as const;

export const getCreateProvinciaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createProvincia>>,
    TError,
    CreateProvinciaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createProvincia>>,
  TError,
  CreateProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateProvinciaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createProvincia>>, CreateProvinciaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createProvincia(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof createProvincia>>>;
export type CreateProvinciaMutationBody = BodyType<Provincia>;
export type CreateProvinciaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateProvinciaMutationVariables = { data: BodyType<Provincia> };

/** @summary Add new entity to Provincias */
export const useCreateProvincia = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createProvincia>>,
      TError,
      CreateProvinciaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createProvincia>>,
  TError,
  CreateProvinciaMutationVariables,
  TContext
> => {
  return useMutation(getCreateProvinciaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Provincias by key
 */
export const getProvincia = (
  id: number,
  params?: GetProvinciaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Provincia>({ url: `/simaveh/Provincias(${id})`, method: 'GET', params, signal }, options);
};

export const getGetProvinciaQueryKey = (id: number, params?: GetProvinciaParams) => {
  return [`/simaveh/Provincias(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetProvinciaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getProvincia>>> = ({ signal }) =>
    getProvincia(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getProvincia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof getProvincia>>>;
export type GetProvinciaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Provincias by key */
export function useGetProvincia<
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetProvinciaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getProvincia>>,
          TError,
          Awaited<ReturnType<typeof getProvincia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Provincias by key */
export function useGetProvincia<
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getProvincia>>,
          TError,
          Awaited<ReturnType<typeof getProvincia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Provincias by key */
export function useGetProvincia<
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Provincias by key */
export function useGetProvincia<
  TData = Awaited<ReturnType<typeof getProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetProvinciaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProvincia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetProvinciaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Provincia existente (todas sus propiedades).
 */
export const replaceProvincia = (
  id: number,
  provincia: BodyType<Provincia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Provincias(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: provincia,
      signal,
    },
    options,
  );
};

export const getReplaceProvinciaMutationKey = () => ['replaceProvincia'] as const;

export const getReplaceProvinciaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceProvincia>>,
    TError,
    ReplaceProvinciaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceProvincia>>,
  TError,
  ReplaceProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceProvinciaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceProvincia>>,
    ReplaceProvinciaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceProvincia(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceProvincia>>>;
export type ReplaceProvinciaMutationBody = BodyType<Provincia>;
export type ReplaceProvinciaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceProvinciaMutationVariables = { id: number; data: BodyType<Provincia> };

/** @summary Reemplaza un/a Provincia existente (todas sus propiedades). */
export const useReplaceProvincia = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceProvincia>>,
      TError,
      ReplaceProvinciaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceProvincia>>,
  TError,
  ReplaceProvinciaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceProvinciaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Provincias
 */
export const deleteProvincia = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Provincias(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteProvinciaMutationKey = () => ['deleteProvincia'] as const;

export const getDeleteProvinciaMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteProvincia>>,
    TError,
    DeleteProvinciaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteProvincia>>,
  TError,
  DeleteProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteProvinciaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteProvincia>>, DeleteProvinciaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteProvincia(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteProvincia>>>;

export type DeleteProvinciaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteProvinciaMutationVariables = { id: number };

/** @summary Delete entity from Provincias */
export const useDeleteProvincia = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteProvincia>>,
      TError,
      DeleteProvinciaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteProvincia>>,
  TError,
  DeleteProvinciaMutationVariables,
  TContext
> => {
  return useMutation(getDeleteProvinciaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Provincias
 */
export const updateProvincia = (
  id: number,
  provincia: BodyType<Provincia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Provincias(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: provincia,
      signal,
    },
    options,
  );
};

export const getUpdateProvinciaMutationKey = () => ['updateProvincia'] as const;

export const getUpdateProvinciaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateProvincia>>,
    TError,
    UpdateProvinciaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateProvincia>>,
  TError,
  UpdateProvinciaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateProvinciaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateProvincia>>, UpdateProvinciaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateProvincia(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateProvinciaMutationResult = NonNullable<Awaited<ReturnType<typeof updateProvincia>>>;
export type UpdateProvinciaMutationBody = BodyType<Provincia>;
export type UpdateProvinciaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateProvinciaMutationVariables = { id: number; data: BodyType<Provincia> };

/** @summary Update entity in Provincias */
export const useUpdateProvincia = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateProvincia>>,
      TError,
      UpdateProvinciaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateProvincia>>,
  TError,
  UpdateProvinciaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateProvinciaMutationOptions(options), queryClient);
};
/**
 * @summary Get Pais from Provincias
 */
export const provinciasGetPais = (
  id: number,
  params?: ProvinciasGetPaisParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pais>({ url: `/simaveh/Provincias(${id})/Pais`, method: 'GET', params, signal }, options);
};

export const getProvinciasGetPaisQueryKey = (id: number, params?: ProvinciasGetPaisParams) => {
  return [`/simaveh/Provincias(${id})/Pais`, ...(params ? [params] : [])] as const;
};

export const getProvinciasGetPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ProvinciasGetPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getProvinciasGetPaisQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof provinciasGetPais>>> = ({ signal }) =>
    provinciasGetPais(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof provinciasGetPais>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ProvinciasGetPaisQueryResult = NonNullable<Awaited<ReturnType<typeof provinciasGetPais>>>;
export type ProvinciasGetPaisQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Pais from Provincias */
export function useProvinciasGetPais<
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | ProvinciasGetPaisParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof provinciasGetPais>>,
          TError,
          Awaited<ReturnType<typeof provinciasGetPais>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Pais from Provincias */
export function useProvinciasGetPais<
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ProvinciasGetPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof provinciasGetPais>>,
          TError,
          Awaited<ReturnType<typeof provinciasGetPais>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Pais from Provincias */
export function useProvinciasGetPais<
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ProvinciasGetPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Pais from Provincias */
export function useProvinciasGetPais<
  TData = Awaited<ReturnType<typeof provinciasGetPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ProvinciasGetPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasGetPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getProvinciasGetPaisQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Partidos from Provincias
 */
export const provinciasListPartidos = (
  id: number,
  params?: ProvinciasListPartidosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PartidoCollectionResponseResponse>(
    { url: `/simaveh/Provincias(${id})/Partidos`, method: 'GET', params, signal },
    options,
  );
};

export const getProvinciasListPartidosQueryKey = (id: number, params?: ProvinciasListPartidosParams) => {
  return [`/simaveh/Provincias(${id})/Partidos`, ...(params ? [params] : [])] as const;
};

export const getProvinciasListPartidosQueryOptions = <
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ProvinciasListPartidosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getProvinciasListPartidosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof provinciasListPartidos>>> = ({ signal }) =>
    provinciasListPartidos(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof provinciasListPartidos>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ProvinciasListPartidosQueryResult = NonNullable<Awaited<ReturnType<typeof provinciasListPartidos>>>;
export type ProvinciasListPartidosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Partidos from Provincias */
export function useProvinciasListPartidos<
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | ProvinciasListPartidosParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof provinciasListPartidos>>,
          TError,
          Awaited<ReturnType<typeof provinciasListPartidos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Partidos from Provincias */
export function useProvinciasListPartidos<
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ProvinciasListPartidosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof provinciasListPartidos>>,
          TError,
          Awaited<ReturnType<typeof provinciasListPartidos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Partidos from Provincias */
export function useProvinciasListPartidos<
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ProvinciasListPartidosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Partidos from Provincias */
export function useProvinciasListPartidos<
  TData = Awaited<ReturnType<typeof provinciasListPartidos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ProvinciasListPartidosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof provinciasListPartidos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getProvinciasListPartidosQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Provincia.
 */
export const provinciasUpdateRef = (
  id: number,
  navigationProperty: 'Pais',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Provincias(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getProvinciasUpdateRefMutationKey = () => ['provinciasUpdateRef'] as const;

export const getProvinciasUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof provinciasUpdateRef>>,
    TError,
    ProvinciasUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof provinciasUpdateRef>>,
  TError,
  ProvinciasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getProvinciasUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof provinciasUpdateRef>>,
    ProvinciasUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return provinciasUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ProvinciasUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof provinciasUpdateRef>>>;
export type ProvinciasUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type ProvinciasUpdateRefMutationError = ErrorType<void>;
export type ProvinciasUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Pais';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Provincia. */
export const useProvinciasUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof provinciasUpdateRef>>,
      TError,
      ProvinciasUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof provinciasUpdateRef>>,
  TError,
  ProvinciasUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getProvinciasUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Provincia.
 */
export const provinciasCreateRef = (
  id: number,
  navigationProperty: 'Partidos',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Provincias(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getProvinciasCreateRefMutationKey = () => ['provinciasCreateRef'] as const;

export const getProvinciasCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof provinciasCreateRef>>,
    TError,
    ProvinciasCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof provinciasCreateRef>>,
  TError,
  ProvinciasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getProvinciasCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof provinciasCreateRef>>,
    ProvinciasCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return provinciasCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ProvinciasCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof provinciasCreateRef>>>;
export type ProvinciasCreateRefMutationBody = BodyType<ReferenceCreate>;
export type ProvinciasCreateRefMutationError = ErrorType<void>;
export type ProvinciasCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Partidos';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Provincia. */
export const useProvinciasCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof provinciasCreateRef>>,
      TError,
      ProvinciasCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof provinciasCreateRef>>,
  TError,
  ProvinciasCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getProvinciasCreateRefMutationOptions(options), queryClient);
};
