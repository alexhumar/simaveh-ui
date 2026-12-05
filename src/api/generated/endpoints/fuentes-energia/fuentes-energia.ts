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
  FuenteEnergia,
  FuenteEnergiaCollectionResponseResponse,
  FuentesEnergiaGetMarcaParams,
  FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  GetFuenteEnergiaParams,
  ListFuenteEnergiaParams,
  Marca,
  ModeloVehiculoCollectionResponseResponse,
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
 * @summary Get entities from FuentesEnergia
 */
export const listFuenteEnergia = (
  params?: ListFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FuenteEnergiaCollectionResponseResponse>(
    { url: `/simaveh/FuentesEnergia`, method: 'GET', params, signal },
    options,
  );
};

export const getListFuenteEnergiaQueryKey = (params?: ListFuenteEnergiaParams) => {
  return [`/simaveh/FuentesEnergia`, ...(params ? [params] : [])] as const;
};

export const getListFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListFuenteEnergiaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listFuenteEnergia>>> = ({ signal }) =>
    listFuenteEnergia(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listFuenteEnergia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof listFuenteEnergia>>>;
export type ListFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from FuentesEnergia */
export function useListFuenteEnergia<
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListFuenteEnergiaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof listFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from FuentesEnergia */
export function useListFuenteEnergia<
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof listFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from FuentesEnergia */
export function useListFuenteEnergia<
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from FuentesEnergia */
export function useListFuenteEnergia<
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListFuenteEnergiaQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to FuentesEnergia
 */
export const createFuenteEnergia = (
  fuenteEnergia: BodyType<FuenteEnergia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FuenteEnergia>(
    {
      url: `/simaveh/FuentesEnergia`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: fuenteEnergia,
      signal,
    },
    options,
  );
};

export const getCreateFuenteEnergiaMutationKey = () => ['createFuenteEnergia'] as const;

export const getCreateFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createFuenteEnergia>>,
    TError,
    CreateFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createFuenteEnergia>>,
  TError,
  CreateFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createFuenteEnergia>>,
    CreateFuenteEnergiaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createFuenteEnergia(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof createFuenteEnergia>>>;
export type CreateFuenteEnergiaMutationBody = BodyType<FuenteEnergia>;
export type CreateFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateFuenteEnergiaMutationVariables = { data: BodyType<FuenteEnergia> };

/** @summary Add new entity to FuentesEnergia */
export const useCreateFuenteEnergia = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createFuenteEnergia>>,
      TError,
      CreateFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createFuenteEnergia>>,
  TError,
  CreateFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getCreateFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from FuentesEnergia by key
 */
export const getFuenteEnergia = (
  id: number,
  params?: GetFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<FuenteEnergia>({ url: `/simaveh/FuentesEnergia(${id})`, method: 'GET', params, signal }, options);
};

export const getGetFuenteEnergiaQueryKey = (id: number, params?: GetFuenteEnergiaParams) => {
  return [`/simaveh/FuentesEnergia(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getFuenteEnergia>>> = ({ signal }) =>
    getFuenteEnergia(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getFuenteEnergia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof getFuenteEnergia>>>;
export type GetFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from FuentesEnergia by key */
export function useGetFuenteEnergia<
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetFuenteEnergiaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof getFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from FuentesEnergia by key */
export function useGetFuenteEnergia<
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof getFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from FuentesEnergia by key */
export function useGetFuenteEnergia<
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from FuentesEnergia by key */
export function useGetFuenteEnergia<
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetFuenteEnergiaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a FuenteEnergia existente (todas sus propiedades).
 */
export const replaceFuenteEnergia = (
  id: number,
  fuenteEnergia: BodyType<FuenteEnergia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/FuentesEnergia(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: fuenteEnergia,
      signal,
    },
    options,
  );
};

export const getReplaceFuenteEnergiaMutationKey = () => ['replaceFuenteEnergia'] as const;

export const getReplaceFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceFuenteEnergia>>,
    TError,
    ReplaceFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceFuenteEnergia>>,
  TError,
  ReplaceFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceFuenteEnergia>>,
    ReplaceFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceFuenteEnergia(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceFuenteEnergia>>>;
export type ReplaceFuenteEnergiaMutationBody = BodyType<FuenteEnergia>;
export type ReplaceFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceFuenteEnergiaMutationVariables = { id: number; data: BodyType<FuenteEnergia> };

/** @summary Reemplaza un/a FuenteEnergia existente (todas sus propiedades). */
export const useReplaceFuenteEnergia = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceFuenteEnergia>>,
      TError,
      ReplaceFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceFuenteEnergia>>,
  TError,
  ReplaceFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from FuentesEnergia
 */
export const deleteFuenteEnergia = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/FuentesEnergia(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteFuenteEnergiaMutationKey = () => ['deleteFuenteEnergia'] as const;

export const getDeleteFuenteEnergiaMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteFuenteEnergia>>,
    TError,
    DeleteFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteFuenteEnergia>>,
  TError,
  DeleteFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteFuenteEnergia>>,
    DeleteFuenteEnergiaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteFuenteEnergia(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteFuenteEnergia>>>;

export type DeleteFuenteEnergiaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteFuenteEnergiaMutationVariables = { id: number };

/** @summary Delete entity from FuentesEnergia */
export const useDeleteFuenteEnergia = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteFuenteEnergia>>,
      TError,
      DeleteFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteFuenteEnergia>>,
  TError,
  DeleteFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getDeleteFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in FuentesEnergia
 */
export const updateFuenteEnergia = (
  id: number,
  fuenteEnergia: BodyType<FuenteEnergia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/FuentesEnergia(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: fuenteEnergia,
      signal,
    },
    options,
  );
};

export const getUpdateFuenteEnergiaMutationKey = () => ['updateFuenteEnergia'] as const;

export const getUpdateFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateFuenteEnergia>>,
    TError,
    UpdateFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateFuenteEnergia>>,
  TError,
  UpdateFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateFuenteEnergia>>,
    UpdateFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateFuenteEnergia(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof updateFuenteEnergia>>>;
export type UpdateFuenteEnergiaMutationBody = BodyType<FuenteEnergia>;
export type UpdateFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateFuenteEnergiaMutationVariables = { id: number; data: BodyType<FuenteEnergia> };

/** @summary Update entity in FuentesEnergia */
export const useUpdateFuenteEnergia = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateFuenteEnergia>>,
      TError,
      UpdateFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateFuenteEnergia>>,
  TError,
  UpdateFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Get Marca from FuentesEnergia
 */
export const fuentesEnergiaGetMarca = (
  id: number,
  params?: FuentesEnergiaGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>({ url: `/simaveh/FuentesEnergia(${id})/Marca`, method: 'GET', params, signal }, options);
};

export const getFuentesEnergiaGetMarcaQueryKey = (id: number, params?: FuentesEnergiaGetMarcaParams) => {
  return [`/simaveh/FuentesEnergia(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getFuentesEnergiaGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: FuentesEnergiaGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getFuentesEnergiaGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>> = ({ signal }) =>
    fuentesEnergiaGetMarca(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type FuentesEnergiaGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>>;
export type FuentesEnergiaGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from FuentesEnergia */
export function useFuentesEnergiaGetMarca<
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | FuentesEnergiaGetMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
          TError,
          Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from FuentesEnergia */
export function useFuentesEnergiaGetMarca<
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: FuentesEnergiaGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
          TError,
          Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from FuentesEnergia */
export function useFuentesEnergiaGetMarca<
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: FuentesEnergiaGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from FuentesEnergia */
export function useFuentesEnergiaGetMarca<
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: FuentesEnergiaGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getFuentesEnergiaGetMarcaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get RecomendacionesModeloVehiculo from FuentesEnergia
 */
export const fuentesEnergiaListRecomendacionesModeloVehiculo = (
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    { url: `/simaveh/FuentesEnergia(${id})/RecomendacionesModeloVehiculo`, method: 'GET', params, signal },
    options,
  );
};

export const getFuentesEnergiaListRecomendacionesModeloVehiculoQueryKey = (
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
) => {
  return [`/simaveh/FuentesEnergia(${id})/RecomendacionesModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getFuentesEnergiaListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getFuentesEnergiaListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>> = ({
    signal,
  }) => fuentesEnergiaListRecomendacionesModeloVehiculo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type FuentesEnergiaListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>
>;
export type FuentesEnergiaListRecomendacionesModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RecomendacionesModeloVehiculo from FuentesEnergia */
export function useFuentesEnergiaListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from FuentesEnergia */
export function useFuentesEnergiaListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from FuentesEnergia */
export function useFuentesEnergiaListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from FuentesEnergia */
export function useFuentesEnergiaListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getFuentesEnergiaListRecomendacionesModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de FuenteEnergia.
 */
export const fuentesEnergiaDeleteRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getFuentesEnergiaDeleteRefMutationKey = () => ['fuentesEnergiaDeleteRef'] as const;

export const getFuentesEnergiaDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
    TError,
    FuentesEnergiaDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
  TError,
  FuentesEnergiaDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
    FuentesEnergiaDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return fuentesEnergiaDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>>;

export type FuentesEnergiaDeleteRefMutationError = ErrorType<void>;
export type FuentesEnergiaDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de FuenteEnergia. */
export const useFuentesEnergiaDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
      TError,
      FuentesEnergiaDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
  TError,
  FuentesEnergiaDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getFuentesEnergiaDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de FuenteEnergia.
 */
export const fuentesEnergiaUpdateRef = (
  id: number,
  navigationProperty: 'Marca' | 'TipoFuenteEnergia',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getFuentesEnergiaUpdateRefMutationKey = () => ['fuentesEnergiaUpdateRef'] as const;

export const getFuentesEnergiaUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
    TError,
    FuentesEnergiaUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
  TError,
  FuentesEnergiaUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
    FuentesEnergiaUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return fuentesEnergiaUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>>;
export type FuentesEnergiaUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type FuentesEnergiaUpdateRefMutationError = ErrorType<void>;
export type FuentesEnergiaUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca' | 'TipoFuenteEnergia';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de FuenteEnergia. */
export const useFuentesEnergiaUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
      TError,
      FuentesEnergiaUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
  TError,
  FuentesEnergiaUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getFuentesEnergiaUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de FuenteEnergia.
 */
export const fuentesEnergiaCreateRef = (
  id: number,
  navigationProperty: 'RecomendacionesModeloVehiculo',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getFuentesEnergiaCreateRefMutationKey = () => ['fuentesEnergiaCreateRef'] as const;

export const getFuentesEnergiaCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
    TError,
    FuentesEnergiaCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
  TError,
  FuentesEnergiaCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
    FuentesEnergiaCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return fuentesEnergiaCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>>;
export type FuentesEnergiaCreateRefMutationBody = BodyType<ReferenceCreate>;
export type FuentesEnergiaCreateRefMutationError = ErrorType<void>;
export type FuentesEnergiaCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de FuenteEnergia. */
export const useFuentesEnergiaCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
      TError,
      FuentesEnergiaCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
  TError,
  FuentesEnergiaCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getFuentesEnergiaCreateRefMutationOptions(options), queryClient);
};
