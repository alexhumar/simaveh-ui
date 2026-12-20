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
  GetTipoTelefonoParams,
  ListTipoTelefonoParams,
  TipoTelefono,
  TipoTelefonoCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from TiposTelefono
 */
export const listTipoTelefono = (params?: MaybeRefOrGetter<ListTipoTelefonoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<TipoTelefonoCollectionResponseResponse>({
    url: `/simaveh/TiposTelefono`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListTipoTelefonoQueryKey = (params?: MaybeRefOrGetter<ListTipoTelefonoParams>) => {
  const queryKey = ['simaveh', 'TiposTelefono', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listTipoTelefono>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListTipoTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoTelefonoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListTipoTelefonoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoTelefono>>> = ({ signal }) =>
    listTipoTelefono(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoTelefono>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoTelefono>>, TError> };
};

export type ListTipoTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoTelefono>>>;
export type ListTipoTelefonoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposTelefono */
export function useListTipoTelefono<
  TData = Awaited<ReturnType<typeof listTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoTelefonoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoTelefono>>, TError>;
} {
  const queryOptions = getListTipoTelefonoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listTipoTelefono>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoTelefono>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listTipoTelefono>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to TiposTelefono
 */
export const createTipoTelefono = (tipoTelefono: MaybeRefOrGetter<TipoTelefono>, signal?: AbortSignal) => {
  tipoTelefono = toValue(tipoTelefono);

  return httpClient<TipoTelefono>({
    url: `/simaveh/TiposTelefono`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: tipoTelefono,
    signal,
  });
};

export const getCreateTipoTelefonoMutationKey = () => ['createTipoTelefono'] as const;

export const getCreateTipoTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoTelefono>>,
    TError,
    CreateTipoTelefonoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoTelefono>>,
  TError,
  CreateTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoTelefonoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoTelefono>>,
    CreateTipoTelefonoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoTelefono(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoTelefono>>>;
export type CreateTipoTelefonoMutationBody = BodyType<TipoTelefono>;
export type CreateTipoTelefonoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoTelefonoMutationVariables = { data: BodyType<TipoTelefono> };

/** @summary Add new entity to TiposTelefono */
export const useCreateTipoTelefono = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoTelefono>>,
      TError,
      CreateTipoTelefonoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createTipoTelefono>>,
  TError,
  CreateTipoTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposTelefono by key
 */
export const getTipoTelefono = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoTelefonoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TipoTelefono>({ url: `/simaveh/TiposTelefono(${id})`, method: 'GET', params, signal });
};

export const getGetTipoTelefonoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoTelefonoParams>,
) => {
  const queryKey = ['simaveh', 'TiposTelefono(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getTipoTelefono>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetTipoTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoTelefonoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetTipoTelefonoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoTelefono>>> = ({ signal }) =>
    getTipoTelefono(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoTelefono>>, TError>;
  };
};

export type GetTipoTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoTelefono>>>;
export type GetTipoTelefonoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposTelefono by key */
export function useGetTipoTelefono<
  TData = Awaited<ReturnType<typeof getTipoTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoTelefonoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoTelefono>>, TError>;
} {
  const queryOptions = getGetTipoTelefonoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getTipoTelefono>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoTelefono>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getTipoTelefono>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a TipoTelefono existente (todas sus propiedades).
 */
export const replaceTipoTelefono = (
  id: MaybeRefOrGetter<number>,
  tipoTelefono: MaybeRefOrGetter<TipoTelefono>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoTelefono = toValue(tipoTelefono);

  return httpClient<void>({
    url: `/simaveh/TiposTelefono(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: tipoTelefono,
    signal,
  });
};

export const getReplaceTipoTelefonoMutationKey = () => ['replaceTipoTelefono'] as const;

export const getReplaceTipoTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoTelefono>>,
    TError,
    ReplaceTipoTelefonoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoTelefono>>,
  TError,
  ReplaceTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoTelefonoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoTelefono>>,
    ReplaceTipoTelefonoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoTelefono(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoTelefono>>>;
export type ReplaceTipoTelefonoMutationBody = BodyType<TipoTelefono>;
export type ReplaceTipoTelefonoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoTelefonoMutationVariables = { id: number; data: BodyType<TipoTelefono> };

/** @summary Reemplaza un/a TipoTelefono existente (todas sus propiedades). */
export const useReplaceTipoTelefono = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoTelefono>>,
      TError,
      ReplaceTipoTelefonoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceTipoTelefono>>,
  TError,
  ReplaceTipoTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposTelefono
 */
export const deleteTipoTelefono = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/TiposTelefono(${id})`, method: 'DELETE', signal });
};

export const getDeleteTipoTelefonoMutationKey = () => ['deleteTipoTelefono'] as const;

export const getDeleteTipoTelefonoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoTelefono>>,
    TError,
    DeleteTipoTelefonoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoTelefono>>,
  TError,
  DeleteTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoTelefonoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoTelefono>>,
    DeleteTipoTelefonoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoTelefono(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoTelefono>>>;

export type DeleteTipoTelefonoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoTelefonoMutationVariables = { id: number };

/** @summary Delete entity from TiposTelefono */
export const useDeleteTipoTelefono = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoTelefono>>,
      TError,
      DeleteTipoTelefonoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteTipoTelefono>>,
  TError,
  DeleteTipoTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposTelefono
 */
export const updateTipoTelefono = (
  id: MaybeRefOrGetter<number>,
  tipoTelefono: MaybeRefOrGetter<TipoTelefono>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoTelefono = toValue(tipoTelefono);

  return httpClient<void>({
    url: `/simaveh/TiposTelefono(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: tipoTelefono,
    signal,
  });
};

export const getUpdateTipoTelefonoMutationKey = () => ['updateTipoTelefono'] as const;

export const getUpdateTipoTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoTelefono>>,
    TError,
    UpdateTipoTelefonoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoTelefono>>,
  TError,
  UpdateTipoTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoTelefonoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoTelefono>>,
    UpdateTipoTelefonoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoTelefono(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoTelefono>>>;
export type UpdateTipoTelefonoMutationBody = BodyType<TipoTelefono>;
export type UpdateTipoTelefonoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoTelefonoMutationVariables = { id: number; data: BodyType<TipoTelefono> };

/** @summary Update entity in TiposTelefono */
export const useUpdateTipoTelefono = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoTelefono>>,
      TError,
      UpdateTipoTelefonoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateTipoTelefono>>,
  TError,
  UpdateTipoTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoTelefonoMutationOptions(options), queryClient);
};
