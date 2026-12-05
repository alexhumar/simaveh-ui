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
  GetPaisParams,
  ListPaisParams,
  Pais,
  PaisCollectionResponseResponse,
  PaisesListProvinciasParams,
  ProvinciaCollectionResponseResponse,
  ReferenceCreate,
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
 * @summary Get entities from Paises
 */
export const listPais = (
  params?: ListPaisParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PaisCollectionResponseResponse>({ url: `/simaveh/Paises`, method: 'GET', params, signal }, options);
};

export const getListPaisQueryKey = (params?: ListPaisParams) => {
  return [`/simaveh/Paises`, ...(params ? [params] : [])] as const;
};

export const getListPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof listPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPaisQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPais>>> = ({ signal }) =>
    listPais(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPais>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListPaisQueryResult = NonNullable<Awaited<ReturnType<typeof listPais>>>;
export type ListPaisQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Paises */
export function useListPais<TData = Awaited<ReturnType<typeof listPais>>, TError = ErrorType<void | ErrorResponse>>(
  params: undefined | ListPaisParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof listPais>>, TError, Awaited<ReturnType<typeof listPais>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Paises */
export function useListPais<TData = Awaited<ReturnType<typeof listPais>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof listPais>>, TError, Awaited<ReturnType<typeof listPais>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Paises */
export function useListPais<TData = Awaited<ReturnType<typeof listPais>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Paises */
export function useListPais<TData = Awaited<ReturnType<typeof listPais>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListPaisQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Paises
 */
export const createPais = (
  pais: BodyType<Pais>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pais>(
    { url: `/simaveh/Paises`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: pais, signal },
    options,
  );
};

export const getCreatePaisMutationKey = () => ['createPais'] as const;

export const getCreatePaisMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPais>>, TError, CreatePaisMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createPais>>, TError, CreatePaisMutationVariables, TContext> => {
  const mutationKey = getCreatePaisMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPais>>, CreatePaisMutationVariables> = (props) => {
    const { data } = props ?? {};

    return createPais(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePaisMutationResult = NonNullable<Awaited<ReturnType<typeof createPais>>>;
export type CreatePaisMutationBody = BodyType<Pais>;
export type CreatePaisMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePaisMutationVariables = { data: BodyType<Pais> };

/** @summary Add new entity to Paises */
export const useCreatePais = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPais>>,
      TError,
      CreatePaisMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createPais>>, TError, CreatePaisMutationVariables, TContext> => {
  return useMutation(getCreatePaisMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Paises by key
 */
export const getPais = (
  id: number,
  params?: GetPaisParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pais>({ url: `/simaveh/Paises(${id})`, method: 'GET', params, signal }, options);
};

export const getGetPaisQueryKey = (id: number, params?: GetPaisParams) => {
  return [`/simaveh/Paises(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof getPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPaisQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPais>>> = ({ signal }) =>
    getPais(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getPais>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetPaisQueryResult = NonNullable<Awaited<ReturnType<typeof getPais>>>;
export type GetPaisQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Paises by key */
export function useGetPais<TData = Awaited<ReturnType<typeof getPais>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params: undefined | GetPaisParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getPais>>, TError, Awaited<ReturnType<typeof getPais>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Paises by key */
export function useGetPais<TData = Awaited<ReturnType<typeof getPais>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof getPais>>, TError, Awaited<ReturnType<typeof getPais>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Paises by key */
export function useGetPais<TData = Awaited<ReturnType<typeof getPais>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Paises by key */
export function useGetPais<TData = Awaited<ReturnType<typeof getPais>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPaisParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetPaisQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Pais existente (todas sus propiedades).
 */
export const replacePais = (
  id: number,
  pais: BodyType<Pais>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Paises(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: pais,
      signal,
    },
    options,
  );
};

export const getReplacePaisMutationKey = () => ['replacePais'] as const;

export const getReplacePaisMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePais>>,
    TError,
    ReplacePaisMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof replacePais>>, TError, ReplacePaisMutationVariables, TContext> => {
  const mutationKey = getReplacePaisMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePais>>, ReplacePaisMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePais(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePaisMutationResult = NonNullable<Awaited<ReturnType<typeof replacePais>>>;
export type ReplacePaisMutationBody = BodyType<Pais>;
export type ReplacePaisMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePaisMutationVariables = { id: number; data: BodyType<Pais> };

/** @summary Reemplaza un/a Pais existente (todas sus propiedades). */
export const useReplacePais = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePais>>,
      TError,
      ReplacePaisMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replacePais>>, TError, ReplacePaisMutationVariables, TContext> => {
  return useMutation(getReplacePaisMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Paises
 */
export const deletePais = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Paises(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePaisMutationKey = () => ['deletePais'] as const;

export const getDeletePaisMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePais>>, TError, DeletePaisMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deletePais>>, TError, DeletePaisMutationVariables, TContext> => {
  const mutationKey = getDeletePaisMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePais>>, DeletePaisMutationVariables> = (props) => {
    const { id } = props ?? {};

    return deletePais(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePaisMutationResult = NonNullable<Awaited<ReturnType<typeof deletePais>>>;

export type DeletePaisMutationError = ErrorType<void | ErrorResponse>;
export type DeletePaisMutationVariables = { id: number };

/** @summary Delete entity from Paises */
export const useDeletePais = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePais>>,
      TError,
      DeletePaisMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deletePais>>, TError, DeletePaisMutationVariables, TContext> => {
  return useMutation(getDeletePaisMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Paises
 */
export const updatePais = (
  id: number,
  pais: BodyType<Pais>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Paises(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: pais,
      signal,
    },
    options,
  );
};

export const getUpdatePaisMutationKey = () => ['updatePais'] as const;

export const getUpdatePaisMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePais>>, TError, UpdatePaisMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updatePais>>, TError, UpdatePaisMutationVariables, TContext> => {
  const mutationKey = getUpdatePaisMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePais>>, UpdatePaisMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return updatePais(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePaisMutationResult = NonNullable<Awaited<ReturnType<typeof updatePais>>>;
export type UpdatePaisMutationBody = BodyType<Pais>;
export type UpdatePaisMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePaisMutationVariables = { id: number; data: BodyType<Pais> };

/** @summary Update entity in Paises */
export const useUpdatePais = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePais>>,
      TError,
      UpdatePaisMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updatePais>>, TError, UpdatePaisMutationVariables, TContext> => {
  return useMutation(getUpdatePaisMutationOptions(options), queryClient);
};
/**
 * @summary Get Provincias from Paises
 */
export const paisesListProvincias = (
  id: number,
  params?: PaisesListProvinciasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ProvinciaCollectionResponseResponse>(
    { url: `/simaveh/Paises(${id})/Provincias`, method: 'GET', params, signal },
    options,
  );
};

export const getPaisesListProvinciasQueryKey = (id: number, params?: PaisesListProvinciasParams) => {
  return [`/simaveh/Paises(${id})/Provincias`, ...(params ? [params] : [])] as const;
};

export const getPaisesListProvinciasQueryOptions = <
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PaisesListProvinciasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getPaisesListProvinciasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof paisesListProvincias>>> = ({ signal }) =>
    paisesListProvincias(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof paisesListProvincias>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type PaisesListProvinciasQueryResult = NonNullable<Awaited<ReturnType<typeof paisesListProvincias>>>;
export type PaisesListProvinciasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Provincias from Paises */
export function usePaisesListProvincias<
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | PaisesListProvinciasParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof paisesListProvincias>>,
          TError,
          Awaited<ReturnType<typeof paisesListProvincias>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Provincias from Paises */
export function usePaisesListProvincias<
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PaisesListProvinciasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof paisesListProvincias>>,
          TError,
          Awaited<ReturnType<typeof paisesListProvincias>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Provincias from Paises */
export function usePaisesListProvincias<
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PaisesListProvinciasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Provincias from Paises */
export function usePaisesListProvincias<
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: PaisesListProvinciasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getPaisesListProvinciasQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Agrega una entidad existente a una coleccion de Pais.
 */
export const paisesCreateRef = (
  id: number,
  navigationProperty: 'Provincias',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Paises(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getPaisesCreateRefMutationKey = () => ['paisesCreateRef'] as const;

export const getPaisesCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof paisesCreateRef>>,
    TError,
    PaisesCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof paisesCreateRef>>,
  TError,
  PaisesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPaisesCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof paisesCreateRef>>, PaisesCreateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return paisesCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type PaisesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof paisesCreateRef>>>;
export type PaisesCreateRefMutationBody = BodyType<ReferenceCreate>;
export type PaisesCreateRefMutationError = ErrorType<void>;
export type PaisesCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Provincias';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Pais. */
export const usePaisesCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof paisesCreateRef>>,
      TError,
      PaisesCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof paisesCreateRef>>,
  TError,
  PaisesCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getPaisesCreateRefMutationOptions(options), queryClient);
};
