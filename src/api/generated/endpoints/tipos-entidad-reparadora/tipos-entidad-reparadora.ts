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
  GetTipoEntidadReparadoraParams,
  ListTipoEntidadReparadoraParams,
  TipoEntidadReparadora,
  TipoEntidadReparadoraCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from TiposEntidadReparadora
 */
export const listTipoEntidadReparadora = (
  params?: MaybeRefOrGetter<ListTipoEntidadReparadoraParams>,
  signal?: AbortSignal,
) => {
  params = toValue(params);

  return httpClient<TipoEntidadReparadoraCollectionResponseResponse>({
    url: `/simaveh/TiposEntidadReparadora`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListTipoEntidadReparadoraQueryKey = (params?: MaybeRefOrGetter<ListTipoEntidadReparadoraParams>) => {
  const queryKey = ['simaveh', 'TiposEntidadReparadora', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListTipoEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoEntidadReparadoraParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListTipoEntidadReparadoraQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoEntidadReparadora>>> = ({ signal }) =>
    listTipoEntidadReparadora(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError> };
};

export type ListTipoEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoEntidadReparadora>>>;
export type ListTipoEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposEntidadReparadora */
export function useListTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoEntidadReparadoraParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError>;
} {
  const queryOptions = getListTipoEntidadReparadoraQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoEntidadReparadora>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listTipoEntidadReparadora>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to TiposEntidadReparadora
 */
export const createTipoEntidadReparadora = (
  tipoEntidadReparadora: MaybeRefOrGetter<TipoEntidadReparadora>,
  signal?: AbortSignal,
) => {
  tipoEntidadReparadora = toValue(tipoEntidadReparadora);

  return httpClient<TipoEntidadReparadora>({
    url: `/simaveh/TiposEntidadReparadora`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: tipoEntidadReparadora,
    signal,
  });
};

export const getCreateTipoEntidadReparadoraMutationKey = () => ['createTipoEntidadReparadora'] as const;

export const getCreateTipoEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
    TError,
    CreateTipoEntidadReparadoraMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
  TError,
  CreateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
    CreateTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoEntidadReparadora(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>
>;
export type CreateTipoEntidadReparadoraMutationBody = BodyType<TipoEntidadReparadora>;
export type CreateTipoEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoEntidadReparadoraMutationVariables = { data: BodyType<TipoEntidadReparadora> };

/** @summary Add new entity to TiposEntidadReparadora */
export const useCreateTipoEntidadReparadora = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
      TError,
      CreateTipoEntidadReparadoraMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createTipoEntidadReparadora>>,
  TError,
  CreateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposEntidadReparadora by key
 */
export const getTipoEntidadReparadora = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoEntidadReparadoraParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TipoEntidadReparadora>({
    url: `/simaveh/TiposEntidadReparadora(${id})`,
    method: 'GET',
    params,
    signal,
  });
};

export const getGetTipoEntidadReparadoraQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoEntidadReparadoraParams>,
) => {
  const queryKey = ['simaveh', 'TiposEntidadReparadora(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetTipoEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoEntidadReparadoraParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetTipoEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoEntidadReparadora>>> = ({ signal }) =>
    getTipoEntidadReparadora(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError>;
  };
};

export type GetTipoEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoEntidadReparadora>>>;
export type GetTipoEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposEntidadReparadora by key */
export function useGetTipoEntidadReparadora<
  TData = Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoEntidadReparadoraParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError>;
} {
  const queryOptions = getGetTipoEntidadReparadoraQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoEntidadReparadora>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getTipoEntidadReparadora>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a TipoEntidadReparadora existente (todas sus propiedades).
 */
export const replaceTipoEntidadReparadora = (
  id: MaybeRefOrGetter<number>,
  tipoEntidadReparadora: MaybeRefOrGetter<TipoEntidadReparadora>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoEntidadReparadora = toValue(tipoEntidadReparadora);

  return httpClient<void>({
    url: `/simaveh/TiposEntidadReparadora(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: tipoEntidadReparadora,
    signal,
  });
};

export const getReplaceTipoEntidadReparadoraMutationKey = () => ['replaceTipoEntidadReparadora'] as const;

export const getReplaceTipoEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
    TError,
    ReplaceTipoEntidadReparadoraMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
  TError,
  ReplaceTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
    ReplaceTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoEntidadReparadora(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>
>;
export type ReplaceTipoEntidadReparadoraMutationBody = BodyType<TipoEntidadReparadora>;
export type ReplaceTipoEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoEntidadReparadoraMutationVariables = { id: number; data: BodyType<TipoEntidadReparadora> };

/** @summary Reemplaza un/a TipoEntidadReparadora existente (todas sus propiedades). */
export const useReplaceTipoEntidadReparadora = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
      TError,
      ReplaceTipoEntidadReparadoraMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceTipoEntidadReparadora>>,
  TError,
  ReplaceTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposEntidadReparadora
 */
export const deleteTipoEntidadReparadora = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/TiposEntidadReparadora(${id})`, method: 'DELETE', signal });
};

export const getDeleteTipoEntidadReparadoraMutationKey = () => ['deleteTipoEntidadReparadora'] as const;

export const getDeleteTipoEntidadReparadoraMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
    TError,
    DeleteTipoEntidadReparadoraMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
  TError,
  DeleteTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
    DeleteTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoEntidadReparadora(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>
>;

export type DeleteTipoEntidadReparadoraMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoEntidadReparadoraMutationVariables = { id: number };

/** @summary Delete entity from TiposEntidadReparadora */
export const useDeleteTipoEntidadReparadora = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
      TError,
      DeleteTipoEntidadReparadoraMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteTipoEntidadReparadora>>,
  TError,
  DeleteTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposEntidadReparadora
 */
export const updateTipoEntidadReparadora = (
  id: MaybeRefOrGetter<number>,
  tipoEntidadReparadora: MaybeRefOrGetter<TipoEntidadReparadora>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoEntidadReparadora = toValue(tipoEntidadReparadora);

  return httpClient<void>({
    url: `/simaveh/TiposEntidadReparadora(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: tipoEntidadReparadora,
    signal,
  });
};

export const getUpdateTipoEntidadReparadoraMutationKey = () => ['updateTipoEntidadReparadora'] as const;

export const getUpdateTipoEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
    TError,
    UpdateTipoEntidadReparadoraMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
  TError,
  UpdateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoEntidadReparadoraMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
    UpdateTipoEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoEntidadReparadora(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoEntidadReparadoraMutationResult = NonNullable<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>
>;
export type UpdateTipoEntidadReparadoraMutationBody = BodyType<TipoEntidadReparadora>;
export type UpdateTipoEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoEntidadReparadoraMutationVariables = { id: number; data: BodyType<TipoEntidadReparadora> };

/** @summary Update entity in TiposEntidadReparadora */
export const useUpdateTipoEntidadReparadora = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
      TError,
      UpdateTipoEntidadReparadoraMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateTipoEntidadReparadora>>,
  TError,
  UpdateTipoEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoEntidadReparadoraMutationOptions(options), queryClient);
};
