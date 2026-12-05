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
  GetTipoFuenteEnergiaParams,
  ListTipoFuenteEnergiaParams,
  TipoFuenteEnergia,
  TipoFuenteEnergiaCollectionResponseResponse,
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
 * @summary Get entities from TiposFuenteEnergia
 */
export const listTipoFuenteEnergia = (
  params?: ListTipoFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoFuenteEnergiaCollectionResponseResponse>(
    { url: `/simaveh/TiposFuenteEnergia`, method: 'GET', params, signal },
    options,
  );
};

export const getListTipoFuenteEnergiaQueryKey = (params?: ListTipoFuenteEnergiaParams) => {
  return [`/simaveh/TiposFuenteEnergia`, ...(params ? [params] : [])] as const;
};

export const getListTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTipoFuenteEnergiaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoFuenteEnergia>>> = ({ signal }) =>
    listTipoFuenteEnergia(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListTipoFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoFuenteEnergia>>>;
export type ListTipoFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposFuenteEnergia */
export function useListTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListTipoFuenteEnergiaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof listTipoFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposFuenteEnergia */
export function useListTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof listTipoFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposFuenteEnergia */
export function useListTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from TiposFuenteEnergia */
export function useListTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListTipoFuenteEnergiaQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to TiposFuenteEnergia
 */
export const createTipoFuenteEnergia = (
  tipoFuenteEnergia: BodyType<TipoFuenteEnergia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoFuenteEnergia>(
    {
      url: `/simaveh/TiposFuenteEnergia`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: tipoFuenteEnergia,
      signal,
    },
    options,
  );
};

export const getCreateTipoFuenteEnergiaMutationKey = () => ['createTipoFuenteEnergia'] as const;

export const getCreateTipoFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
    TError,
    CreateTipoFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
  TError,
  CreateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
    CreateTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoFuenteEnergia(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoFuenteEnergia>>>;
export type CreateTipoFuenteEnergiaMutationBody = BodyType<TipoFuenteEnergia>;
export type CreateTipoFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoFuenteEnergiaMutationVariables = { data: BodyType<TipoFuenteEnergia> };

/** @summary Add new entity to TiposFuenteEnergia */
export const useCreateTipoFuenteEnergia = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
      TError,
      CreateTipoFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
  TError,
  CreateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposFuenteEnergia by key
 */
export const getTipoFuenteEnergia = (
  id: number,
  params?: GetTipoFuenteEnergiaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoFuenteEnergia>(
    { url: `/simaveh/TiposFuenteEnergia(${id})`, method: 'GET', params, signal },
    options,
  );
};

export const getGetTipoFuenteEnergiaQueryKey = (id: number, params?: GetTipoFuenteEnergiaParams) => {
  return [`/simaveh/TiposFuenteEnergia(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTipoFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoFuenteEnergia>>> = ({ signal }) =>
    getTipoFuenteEnergia(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetTipoFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoFuenteEnergia>>>;
export type GetTipoFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposFuenteEnergia by key */
export function useGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetTipoFuenteEnergiaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof getTipoFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposFuenteEnergia by key */
export function useGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
          TError,
          Awaited<ReturnType<typeof getTipoFuenteEnergia>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposFuenteEnergia by key */
export function useGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from TiposFuenteEnergia by key */
export function useGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTipoFuenteEnergiaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetTipoFuenteEnergiaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a TipoFuenteEnergia existente (todas sus propiedades).
 */
export const replaceTipoFuenteEnergia = (
  id: number,
  tipoFuenteEnergia: BodyType<TipoFuenteEnergia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposFuenteEnergia(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: tipoFuenteEnergia,
      signal,
    },
    options,
  );
};

export const getReplaceTipoFuenteEnergiaMutationKey = () => ['replaceTipoFuenteEnergia'] as const;

export const getReplaceTipoFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
    TError,
    ReplaceTipoFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
  TError,
  ReplaceTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
    ReplaceTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoFuenteEnergia(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>>;
export type ReplaceTipoFuenteEnergiaMutationBody = BodyType<TipoFuenteEnergia>;
export type ReplaceTipoFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoFuenteEnergiaMutationVariables = { id: number; data: BodyType<TipoFuenteEnergia> };

/** @summary Reemplaza un/a TipoFuenteEnergia existente (todas sus propiedades). */
export const useReplaceTipoFuenteEnergia = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
      TError,
      ReplaceTipoFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
  TError,
  ReplaceTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposFuenteEnergia
 */
export const deleteTipoFuenteEnergia = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/TiposFuenteEnergia(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteTipoFuenteEnergiaMutationKey = () => ['deleteTipoFuenteEnergia'] as const;

export const getDeleteTipoFuenteEnergiaMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
    TError,
    DeleteTipoFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
  TError,
  DeleteTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
    DeleteTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoFuenteEnergia(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>>;

export type DeleteTipoFuenteEnergiaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoFuenteEnergiaMutationVariables = { id: number };

/** @summary Delete entity from TiposFuenteEnergia */
export const useDeleteTipoFuenteEnergia = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
      TError,
      DeleteTipoFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
  TError,
  DeleteTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposFuenteEnergia
 */
export const updateTipoFuenteEnergia = (
  id: number,
  tipoFuenteEnergia: BodyType<TipoFuenteEnergia>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/TiposFuenteEnergia(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: tipoFuenteEnergia,
      signal,
    },
    options,
  );
};

export const getUpdateTipoFuenteEnergiaMutationKey = () => ['updateTipoFuenteEnergia'] as const;

export const getUpdateTipoFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
    TError,
    UpdateTipoFuenteEnergiaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
  TError,
  UpdateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
    UpdateTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoFuenteEnergia(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoFuenteEnergia>>>;
export type UpdateTipoFuenteEnergiaMutationBody = BodyType<TipoFuenteEnergia>;
export type UpdateTipoFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoFuenteEnergiaMutationVariables = { id: number; data: BodyType<TipoFuenteEnergia> };

/** @summary Update entity in TiposFuenteEnergia */
export const useUpdateTipoFuenteEnergia = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
      TError,
      UpdateTipoFuenteEnergiaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
  TError,
  UpdateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoFuenteEnergiaMutationOptions(options), queryClient);
};
