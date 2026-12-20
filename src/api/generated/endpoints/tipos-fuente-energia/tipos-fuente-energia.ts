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
  GetTipoFuenteEnergiaParams,
  ListTipoFuenteEnergiaParams,
  TipoFuenteEnergia,
  TipoFuenteEnergiaCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from TiposFuenteEnergia
 */
export const listTipoFuenteEnergia = (params?: MaybeRefOrGetter<ListTipoFuenteEnergiaParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<TipoFuenteEnergiaCollectionResponseResponse>({
    url: `/simaveh/TiposFuenteEnergia`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListTipoFuenteEnergiaQueryKey = (params?: MaybeRefOrGetter<ListTipoFuenteEnergiaParams>) => {
  const queryKey = ['simaveh', 'TiposFuenteEnergia', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoFuenteEnergiaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListTipoFuenteEnergiaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoFuenteEnergia>>> = ({ signal }) =>
    listTipoFuenteEnergia(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError> };
};

export type ListTipoFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoFuenteEnergia>>>;
export type ListTipoFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposFuenteEnergia */
export function useListTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoFuenteEnergiaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError>;
} {
  const queryOptions = getListTipoFuenteEnergiaQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoFuenteEnergia>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listTipoFuenteEnergia>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to TiposFuenteEnergia
 */
export const createTipoFuenteEnergia = (
  tipoFuenteEnergia: MaybeRefOrGetter<TipoFuenteEnergia>,
  signal?: AbortSignal,
) => {
  tipoFuenteEnergia = toValue(tipoFuenteEnergia);

  return httpClient<TipoFuenteEnergia>({
    url: `/simaveh/TiposFuenteEnergia`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: tipoFuenteEnergia,
    signal,
  });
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
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
  TError,
  CreateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoFuenteEnergia>>,
    CreateTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoFuenteEnergia(data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoFuenteEnergiaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TipoFuenteEnergia>({ url: `/simaveh/TiposFuenteEnergia(${id})`, method: 'GET', params, signal });
};

export const getGetTipoFuenteEnergiaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoFuenteEnergiaParams>,
) => {
  const queryKey = ['simaveh', 'TiposFuenteEnergia(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetTipoFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoFuenteEnergiaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetTipoFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoFuenteEnergia>>> = ({ signal }) =>
    getTipoFuenteEnergia(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError>;
  };
};

export type GetTipoFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoFuenteEnergia>>>;
export type GetTipoFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposFuenteEnergia by key */
export function useGetTipoFuenteEnergia<
  TData = Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoFuenteEnergiaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError>;
} {
  const queryOptions = getGetTipoFuenteEnergiaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoFuenteEnergia>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getTipoFuenteEnergia>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a TipoFuenteEnergia existente (todas sus propiedades).
 */
export const replaceTipoFuenteEnergia = (
  id: MaybeRefOrGetter<number>,
  tipoFuenteEnergia: MaybeRefOrGetter<TipoFuenteEnergia>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoFuenteEnergia = toValue(tipoFuenteEnergia);

  return httpClient<void>({
    url: `/simaveh/TiposFuenteEnergia(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: tipoFuenteEnergia,
    signal,
  });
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
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
  TError,
  ReplaceTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoFuenteEnergia>>,
    ReplaceTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoFuenteEnergia(id, data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
export const deleteTipoFuenteEnergia = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/TiposFuenteEnergia(${id})`, method: 'DELETE', signal });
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
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
  TError,
  DeleteTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoFuenteEnergia>>,
    DeleteTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoFuenteEnergia(id);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
  id: MaybeRefOrGetter<number>,
  tipoFuenteEnergia: MaybeRefOrGetter<TipoFuenteEnergia>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoFuenteEnergia = toValue(tipoFuenteEnergia);

  return httpClient<void>({
    url: `/simaveh/TiposFuenteEnergia(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: tipoFuenteEnergia,
    signal,
  });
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
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
  TError,
  UpdateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoFuenteEnergiaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
    UpdateTipoFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoFuenteEnergia(id, data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateTipoFuenteEnergia>>,
  TError,
  UpdateTipoFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoFuenteEnergiaMutationOptions(options), queryClient);
};
