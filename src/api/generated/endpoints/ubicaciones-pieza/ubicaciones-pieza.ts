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
  GetUbicacionPiezaParams,
  ListUbicacionPiezaParams,
  UbicacionPieza,
  UbicacionPiezaCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from UbicacionesPieza
 */
export const listUbicacionPieza = (params?: MaybeRefOrGetter<ListUbicacionPiezaParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<UbicacionPiezaCollectionResponseResponse>({
    url: `/simaveh/UbicacionesPieza`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListUbicacionPiezaQueryKey = (params?: MaybeRefOrGetter<ListUbicacionPiezaParams>) => {
  const queryKey = ['simaveh', 'UbicacionesPieza', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listUbicacionPieza>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListUbicacionPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListUbicacionPiezaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListUbicacionPiezaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listUbicacionPieza>>> = ({ signal }) =>
    listUbicacionPieza(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listUbicacionPieza>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listUbicacionPieza>>, TError> };
};

export type ListUbicacionPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof listUbicacionPieza>>>;
export type ListUbicacionPiezaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from UbicacionesPieza */
export function useListUbicacionPieza<
  TData = Awaited<ReturnType<typeof listUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListUbicacionPiezaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listUbicacionPieza>>, TError>;
} {
  const queryOptions = getListUbicacionPiezaQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listUbicacionPieza>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listUbicacionPieza>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listUbicacionPieza>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to UbicacionesPieza
 */
export const createUbicacionPieza = (ubicacionPieza: MaybeRefOrGetter<UbicacionPieza>, signal?: AbortSignal) => {
  ubicacionPieza = toValue(ubicacionPieza);

  return httpClient<UbicacionPieza>({
    url: `/simaveh/UbicacionesPieza`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: ubicacionPieza,
    signal,
  });
};

export const getCreateUbicacionPiezaMutationKey = () => ['createUbicacionPieza'] as const;

export const getCreateUbicacionPiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createUbicacionPieza>>,
    TError,
    CreateUbicacionPiezaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createUbicacionPieza>>,
  TError,
  CreateUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateUbicacionPiezaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createUbicacionPieza>>,
    CreateUbicacionPiezaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createUbicacionPieza(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof createUbicacionPieza>>>;
export type CreateUbicacionPiezaMutationBody = BodyType<UbicacionPieza>;
export type CreateUbicacionPiezaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateUbicacionPiezaMutationVariables = { data: BodyType<UbicacionPieza> };

/** @summary Add new entity to UbicacionesPieza */
export const useCreateUbicacionPieza = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createUbicacionPieza>>,
      TError,
      CreateUbicacionPiezaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createUbicacionPieza>>,
  TError,
  CreateUbicacionPiezaMutationVariables,
  TContext
> => {
  return useMutation(getCreateUbicacionPiezaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from UbicacionesPieza by key
 */
export const getUbicacionPieza = (
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetUbicacionPiezaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<UbicacionPieza>({ url: `/simaveh/UbicacionesPieza('${id}')`, method: 'GET', params, signal });
};

export const getGetUbicacionPiezaQueryKey = (
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetUbicacionPiezaParams>,
) => {
  const queryKey = ['simaveh', "UbicacionesPieza('", id, "')", ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getUbicacionPieza>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetUbicacionPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetUbicacionPiezaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetUbicacionPiezaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getUbicacionPieza>>> = ({ signal }) =>
    getUbicacionPieza(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getUbicacionPieza>>, TError>;
  };
};

export type GetUbicacionPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof getUbicacionPieza>>>;
export type GetUbicacionPiezaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from UbicacionesPieza by key */
export function useGetUbicacionPieza<
  TData = Awaited<ReturnType<typeof getUbicacionPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetUbicacionPiezaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getUbicacionPieza>>, TError>;
} {
  const queryOptions = getGetUbicacionPiezaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getUbicacionPieza>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getUbicacionPieza>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getUbicacionPieza>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a UbicacionPieza existente (todas sus propiedades).
 */
export const replaceUbicacionPieza = (
  id: MaybeRefOrGetter<string>,
  ubicacionPieza: MaybeRefOrGetter<UbicacionPieza>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  ubicacionPieza = toValue(ubicacionPieza);

  return httpClient<void>({
    url: `/simaveh/UbicacionesPieza('${id}')`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: ubicacionPieza,
    signal,
  });
};

export const getReplaceUbicacionPiezaMutationKey = () => ['replaceUbicacionPieza'] as const;

export const getReplaceUbicacionPiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceUbicacionPieza>>,
    TError,
    ReplaceUbicacionPiezaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceUbicacionPieza>>,
  TError,
  ReplaceUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceUbicacionPiezaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceUbicacionPieza>>,
    ReplaceUbicacionPiezaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceUbicacionPieza(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceUbicacionPieza>>>;
export type ReplaceUbicacionPiezaMutationBody = BodyType<UbicacionPieza>;
export type ReplaceUbicacionPiezaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceUbicacionPiezaMutationVariables = { id: string; data: BodyType<UbicacionPieza> };

/** @summary Reemplaza un/a UbicacionPieza existente (todas sus propiedades). */
export const useReplaceUbicacionPieza = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceUbicacionPieza>>,
      TError,
      ReplaceUbicacionPiezaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceUbicacionPieza>>,
  TError,
  ReplaceUbicacionPiezaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceUbicacionPiezaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from UbicacionesPieza
 */
export const deleteUbicacionPieza = (id: MaybeRefOrGetter<string>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/UbicacionesPieza('${id}')`, method: 'DELETE', signal });
};

export const getDeleteUbicacionPiezaMutationKey = () => ['deleteUbicacionPieza'] as const;

export const getDeleteUbicacionPiezaMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteUbicacionPieza>>,
    TError,
    DeleteUbicacionPiezaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteUbicacionPieza>>,
  TError,
  DeleteUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteUbicacionPiezaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteUbicacionPieza>>,
    DeleteUbicacionPiezaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteUbicacionPieza(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteUbicacionPieza>>>;

export type DeleteUbicacionPiezaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteUbicacionPiezaMutationVariables = { id: string };

/** @summary Delete entity from UbicacionesPieza */
export const useDeleteUbicacionPieza = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteUbicacionPieza>>,
      TError,
      DeleteUbicacionPiezaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteUbicacionPieza>>,
  TError,
  DeleteUbicacionPiezaMutationVariables,
  TContext
> => {
  return useMutation(getDeleteUbicacionPiezaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in UbicacionesPieza
 */
export const updateUbicacionPieza = (
  id: MaybeRefOrGetter<string>,
  ubicacionPieza: MaybeRefOrGetter<UbicacionPieza>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  ubicacionPieza = toValue(ubicacionPieza);

  return httpClient<void>({
    url: `/simaveh/UbicacionesPieza('${id}')`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: ubicacionPieza,
    signal,
  });
};

export const getUpdateUbicacionPiezaMutationKey = () => ['updateUbicacionPieza'] as const;

export const getUpdateUbicacionPiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateUbicacionPieza>>,
    TError,
    UpdateUbicacionPiezaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateUbicacionPieza>>,
  TError,
  UpdateUbicacionPiezaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateUbicacionPiezaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateUbicacionPieza>>,
    UpdateUbicacionPiezaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateUbicacionPieza(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateUbicacionPiezaMutationResult = NonNullable<Awaited<ReturnType<typeof updateUbicacionPieza>>>;
export type UpdateUbicacionPiezaMutationBody = BodyType<UbicacionPieza>;
export type UpdateUbicacionPiezaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateUbicacionPiezaMutationVariables = { id: string; data: BodyType<UbicacionPieza> };

/** @summary Update entity in UbicacionesPieza */
export const useUpdateUbicacionPieza = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateUbicacionPieza>>,
      TError,
      UpdateUbicacionPiezaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateUbicacionPieza>>,
  TError,
  UpdateUbicacionPiezaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateUbicacionPiezaMutationOptions(options), queryClient);
};
