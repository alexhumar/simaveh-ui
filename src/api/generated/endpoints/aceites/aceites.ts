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
  Aceite,
  AceiteCollectionResponseResponse,
  AceitesListRecomendacionesModeloVehiculoParams,
  ErrorResponse,
  ErroresValidacion,
  GetAceiteParams,
  ListAceiteParams,
  ModeloVehiculoCollectionResponseResponse,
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
 * @summary Get entities from Aceites
 */
export const listAceite = (
  params?: ListAceiteParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<AceiteCollectionResponseResponse>(
    { url: `/simaveh/Aceites`, method: 'GET', params, signal },
    options,
  );
};

export const getListAceiteQueryKey = (params?: ListAceiteParams) => {
  return [`/simaveh/Aceites`, ...(params ? [params] : [])] as const;
};

export const getListAceiteQueryOptions = <
  TData = Awaited<ReturnType<typeof listAceite>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListAceiteParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListAceiteQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listAceite>>> = ({ signal }) =>
    listAceite(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listAceite>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListAceiteQueryResult = NonNullable<Awaited<ReturnType<typeof listAceite>>>;
export type ListAceiteQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Aceites */
export function useListAceite<TData = Awaited<ReturnType<typeof listAceite>>, TError = ErrorType<void | ErrorResponse>>(
  params: undefined | ListAceiteParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listAceite>>,
          TError,
          Awaited<ReturnType<typeof listAceite>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Aceites */
export function useListAceite<TData = Awaited<ReturnType<typeof listAceite>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListAceiteParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listAceite>>,
          TError,
          Awaited<ReturnType<typeof listAceite>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Aceites */
export function useListAceite<TData = Awaited<ReturnType<typeof listAceite>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListAceiteParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Aceites */
export function useListAceite<TData = Awaited<ReturnType<typeof listAceite>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListAceiteParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAceite>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListAceiteQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Aceites
 */
export const createAceite = (
  aceite: BodyType<Aceite>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Aceite>(
    { url: `/simaveh/Aceites`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: aceite, signal },
    options,
  );
};

export const getCreateAceiteMutationKey = () => ['createAceite'] as const;

export const getCreateAceiteMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createAceite>>,
    TError,
    CreateAceiteMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createAceite>>, TError, CreateAceiteMutationVariables, TContext> => {
  const mutationKey = getCreateAceiteMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createAceite>>, CreateAceiteMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createAceite(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof createAceite>>>;
export type CreateAceiteMutationBody = BodyType<Aceite>;
export type CreateAceiteMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateAceiteMutationVariables = { data: BodyType<Aceite> };

/** @summary Add new entity to Aceites */
export const useCreateAceite = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createAceite>>,
      TError,
      CreateAceiteMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createAceite>>, TError, CreateAceiteMutationVariables, TContext> => {
  return useMutation(getCreateAceiteMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Aceites by key
 */
export const getAceite = (
  id: number,
  params?: GetAceiteParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Aceite>({ url: `/simaveh/Aceites(${id})`, method: 'GET', params, signal }, options);
};

export const getGetAceiteQueryKey = (id: number, params?: GetAceiteParams) => {
  return [`/simaveh/Aceites(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetAceiteQueryOptions = <
  TData = Awaited<ReturnType<typeof getAceite>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetAceiteParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetAceiteQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getAceite>>> = ({ signal }) =>
    getAceite(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getAceite>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetAceiteQueryResult = NonNullable<Awaited<ReturnType<typeof getAceite>>>;
export type GetAceiteQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Aceites by key */
export function useGetAceite<TData = Awaited<ReturnType<typeof getAceite>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params: undefined | GetAceiteParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getAceite>>, TError, Awaited<ReturnType<typeof getAceite>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Aceites by key */
export function useGetAceite<TData = Awaited<ReturnType<typeof getAceite>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetAceiteParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getAceite>>,
          TError,
          Awaited<ReturnType<typeof getAceite>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Aceites by key */
export function useGetAceite<TData = Awaited<ReturnType<typeof getAceite>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetAceiteParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Aceites by key */
export function useGetAceite<TData = Awaited<ReturnType<typeof getAceite>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetAceiteParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAceite>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetAceiteQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Aceite existente (todas sus propiedades).
 */
export const replaceAceite = (
  id: number,
  aceite: BodyType<Aceite>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Aceites(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: aceite,
      signal,
    },
    options,
  );
};

export const getReplaceAceiteMutationKey = () => ['replaceAceite'] as const;

export const getReplaceAceiteMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceAceite>>,
    TError,
    ReplaceAceiteMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceAceite>>, TError, ReplaceAceiteMutationVariables, TContext> => {
  const mutationKey = getReplaceAceiteMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceAceite>>, ReplaceAceiteMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceAceite(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof replaceAceite>>>;
export type ReplaceAceiteMutationBody = BodyType<Aceite>;
export type ReplaceAceiteMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceAceiteMutationVariables = { id: number; data: BodyType<Aceite> };

/** @summary Reemplaza un/a Aceite existente (todas sus propiedades). */
export const useReplaceAceite = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceAceite>>,
      TError,
      ReplaceAceiteMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replaceAceite>>, TError, ReplaceAceiteMutationVariables, TContext> => {
  return useMutation(getReplaceAceiteMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Aceites
 */
export const deleteAceite = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Aceites(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteAceiteMutationKey = () => ['deleteAceite'] as const;

export const getDeleteAceiteMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteAceite>>,
    TError,
    DeleteAceiteMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteAceite>>, TError, DeleteAceiteMutationVariables, TContext> => {
  const mutationKey = getDeleteAceiteMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteAceite>>, DeleteAceiteMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteAceite(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAceite>>>;

export type DeleteAceiteMutationError = ErrorType<void | ErrorResponse>;
export type DeleteAceiteMutationVariables = { id: number };

/** @summary Delete entity from Aceites */
export const useDeleteAceite = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteAceite>>,
      TError,
      DeleteAceiteMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteAceite>>, TError, DeleteAceiteMutationVariables, TContext> => {
  return useMutation(getDeleteAceiteMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Aceites
 */
export const updateAceite = (
  id: number,
  aceite: BodyType<Aceite>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Aceites(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: aceite,
      signal,
    },
    options,
  );
};

export const getUpdateAceiteMutationKey = () => ['updateAceite'] as const;

export const getUpdateAceiteMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateAceite>>,
    TError,
    UpdateAceiteMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updateAceite>>, TError, UpdateAceiteMutationVariables, TContext> => {
  const mutationKey = getUpdateAceiteMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateAceite>>, UpdateAceiteMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateAceite(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateAceiteMutationResult = NonNullable<Awaited<ReturnType<typeof updateAceite>>>;
export type UpdateAceiteMutationBody = BodyType<Aceite>;
export type UpdateAceiteMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateAceiteMutationVariables = { id: number; data: BodyType<Aceite> };

/** @summary Update entity in Aceites */
export const useUpdateAceite = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateAceite>>,
      TError,
      UpdateAceiteMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateAceite>>, TError, UpdateAceiteMutationVariables, TContext> => {
  return useMutation(getUpdateAceiteMutationOptions(options), queryClient);
};
/**
 * @summary Get RecomendacionesModeloVehiculo from Aceites
 */
export const aceitesListRecomendacionesModeloVehiculo = (
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    { url: `/simaveh/Aceites(${id})/RecomendacionesModeloVehiculo`, method: 'GET', params, signal },
    options,
  );
};

export const getAceitesListRecomendacionesModeloVehiculoQueryKey = (
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
) => {
  return [`/simaveh/Aceites(${id})/RecomendacionesModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getAceitesListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getAceitesListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>> = ({ signal }) =>
    aceitesListRecomendacionesModeloVehiculo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type AceitesListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>
>;
export type AceitesListRecomendacionesModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RecomendacionesModeloVehiculo from Aceites */
export function useAceitesListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | AceitesListRecomendacionesModeloVehiculoParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from Aceites */
export function useAceitesListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from Aceites */
export function useAceitesListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from Aceites */
export function useAceitesListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: AceitesListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof aceitesListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getAceitesListRecomendacionesModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Aceite.
 */
export const aceitesDeleteRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/Aceites(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getAceitesDeleteRefMutationKey = () => ['aceitesDeleteRef'] as const;

export const getAceitesDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof aceitesDeleteRef>>,
    TError,
    AceitesDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof aceitesDeleteRef>>,
  TError,
  AceitesDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getAceitesDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof aceitesDeleteRef>>,
    AceitesDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return aceitesDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type AceitesDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof aceitesDeleteRef>>>;

export type AceitesDeleteRefMutationError = ErrorType<void>;
export type AceitesDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Aceite. */
export const useAceitesDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof aceitesDeleteRef>>,
      TError,
      AceitesDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof aceitesDeleteRef>>,
  TError,
  AceitesDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getAceitesDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Aceite.
 */
export const aceitesCreateRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Aceites(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getAceitesCreateRefMutationKey = () => ['aceitesCreateRef'] as const;

export const getAceitesCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof aceitesCreateRef>>,
    TError,
    AceitesCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof aceitesCreateRef>>,
  TError,
  AceitesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAceitesCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof aceitesCreateRef>>,
    AceitesCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return aceitesCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type AceitesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof aceitesCreateRef>>>;
export type AceitesCreateRefMutationBody = BodyType<ReferenceCreate>;
export type AceitesCreateRefMutationError = ErrorType<void>;
export type AceitesCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Aceite. */
export const useAceitesCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof aceitesCreateRef>>,
      TError,
      AceitesCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof aceitesCreateRef>>,
  TError,
  AceitesCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getAceitesCreateRefMutationOptions(options), queryClient);
};
