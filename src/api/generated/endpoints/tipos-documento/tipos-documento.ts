/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { useMutation, useQuery } from '@tanstack/vue-query';
import type {
  DataTag,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationReturnType,
  UseQueryOptions,
  UseQueryReturnType,
} from '@tanstack/vue-query';

import { computed, toValue, unref } from 'vue';
import type { MaybeRefOrGetter } from 'vue';

import type {
  ErrorResponse,
  ErroresValidacion,
  GetTipoDocumentoParams,
  ListTipoDocumentoParams,
  TipoDocumento,
  TipoDocumentoCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from TiposDocumento
 */
export const listTipoDocumento = (params?: MaybeRefOrGetter<ListTipoDocumentoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<TipoDocumentoCollectionResponseResponse>({
    url: `/simaveh/TiposDocumento`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListTipoDocumentoQueryKey = (params?: MaybeRefOrGetter<ListTipoDocumentoParams>) => {
  const queryKey = ['simaveh', 'TiposDocumento', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listTipoDocumento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoDocumentoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListTipoDocumentoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoDocumento>>> = ({ signal }) =>
    listTipoDocumento(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoDocumento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoDocumento>>, TError> };
};

export type ListTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoDocumento>>>;
export type ListTipoDocumentoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposDocumento */
export function useListTipoDocumento<
  TData = Awaited<ReturnType<typeof listTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoDocumentoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoDocumento>>, TError>;
} {
  const queryOptions = getListTipoDocumentoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listTipoDocumento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoDocumento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listTipoDocumento>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to TiposDocumento
 */
export const createTipoDocumento = (tipoDocumento: MaybeRefOrGetter<TipoDocumento>, signal?: AbortSignal) => {
  tipoDocumento = toValue(tipoDocumento);

  return httpClient<TipoDocumento>({
    url: `/simaveh/TiposDocumento`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: tipoDocumento,
    signal,
  });
};

export const getCreateTipoDocumentoMutationKey = () => ['createTipoDocumento'] as const;

export const getCreateTipoDocumentoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoDocumento>>,
    TError,
    CreateTipoDocumentoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoDocumento>>,
  TError,
  CreateTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoDocumentoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoDocumento>>,
    CreateTipoDocumentoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoDocumento(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoDocumento>>>;
export type CreateTipoDocumentoMutationBody = BodyType<TipoDocumento>;
export type CreateTipoDocumentoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoDocumentoMutationVariables = { data: BodyType<TipoDocumento> };

/** @summary Add new entity to TiposDocumento */
export const useCreateTipoDocumento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoDocumento>>,
      TError,
      CreateTipoDocumentoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createTipoDocumento>>,
  TError,
  CreateTipoDocumentoMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoDocumentoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposDocumento by key
 */
export const getTipoDocumento = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoDocumentoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TipoDocumento>({ url: `/simaveh/TiposDocumento(${id})`, method: 'GET', params, signal });
};

export const getGetTipoDocumentoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoDocumentoParams>,
) => {
  const queryKey = ['simaveh', 'TiposDocumento(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getTipoDocumento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoDocumentoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoDocumento>>> = ({ signal }) =>
    getTipoDocumento(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoDocumento>>, TError>;
  };
};

export type GetTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoDocumento>>>;
export type GetTipoDocumentoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposDocumento by key */
export function useGetTipoDocumento<
  TData = Awaited<ReturnType<typeof getTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoDocumentoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoDocumento>>, TError>;
} {
  const queryOptions = getGetTipoDocumentoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getTipoDocumento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoDocumento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getTipoDocumento>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a TipoDocumento existente (todas sus propiedades).
 */
export const replaceTipoDocumento = (
  id: MaybeRefOrGetter<number>,
  tipoDocumento: MaybeRefOrGetter<TipoDocumento>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoDocumento = toValue(tipoDocumento);

  return httpClient<void>({
    url: `/simaveh/TiposDocumento(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: tipoDocumento,
    signal,
  });
};

export const getReplaceTipoDocumentoMutationKey = () => ['replaceTipoDocumento'] as const;

export const getReplaceTipoDocumentoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoDocumento>>,
    TError,
    ReplaceTipoDocumentoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoDocumento>>,
  TError,
  ReplaceTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoDocumentoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoDocumento>>,
    ReplaceTipoDocumentoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoDocumento(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoDocumento>>>;
export type ReplaceTipoDocumentoMutationBody = BodyType<TipoDocumento>;
export type ReplaceTipoDocumentoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoDocumentoMutationVariables = { id: number; data: BodyType<TipoDocumento> };

/** @summary Reemplaza un/a TipoDocumento existente (todas sus propiedades). */
export const useReplaceTipoDocumento = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoDocumento>>,
      TError,
      ReplaceTipoDocumentoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceTipoDocumento>>,
  TError,
  ReplaceTipoDocumentoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoDocumentoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposDocumento
 */
export const deleteTipoDocumento = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/TiposDocumento(${id})`, method: 'DELETE', signal });
};

export const getDeleteTipoDocumentoMutationKey = () => ['deleteTipoDocumento'] as const;

export const getDeleteTipoDocumentoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoDocumento>>,
    TError,
    DeleteTipoDocumentoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoDocumento>>,
  TError,
  DeleteTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoDocumentoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoDocumento>>,
    DeleteTipoDocumentoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoDocumento(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoDocumento>>>;

export type DeleteTipoDocumentoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoDocumentoMutationVariables = { id: number };

/** @summary Delete entity from TiposDocumento */
export const useDeleteTipoDocumento = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoDocumento>>,
      TError,
      DeleteTipoDocumentoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteTipoDocumento>>,
  TError,
  DeleteTipoDocumentoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoDocumentoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposDocumento
 */
export const updateTipoDocumento = (
  id: MaybeRefOrGetter<number>,
  tipoDocumento: MaybeRefOrGetter<TipoDocumento>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoDocumento = toValue(tipoDocumento);

  return httpClient<void>({
    url: `/simaveh/TiposDocumento(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: tipoDocumento,
    signal,
  });
};

export const getUpdateTipoDocumentoMutationKey = () => ['updateTipoDocumento'] as const;

export const getUpdateTipoDocumentoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoDocumento>>,
    TError,
    UpdateTipoDocumentoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoDocumento>>,
  TError,
  UpdateTipoDocumentoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoDocumentoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoDocumento>>,
    UpdateTipoDocumentoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoDocumento(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoDocumentoMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoDocumento>>>;
export type UpdateTipoDocumentoMutationBody = BodyType<TipoDocumento>;
export type UpdateTipoDocumentoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoDocumentoMutationVariables = { id: number; data: BodyType<TipoDocumento> };

/** @summary Update entity in TiposDocumento */
export const useUpdateTipoDocumento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoDocumento>>,
      TError,
      UpdateTipoDocumentoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateTipoDocumento>>,
  TError,
  UpdateTipoDocumentoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoDocumentoMutationOptions(options), queryClient);
};
