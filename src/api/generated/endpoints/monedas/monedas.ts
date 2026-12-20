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
  GetMonedaParams,
  ListMonedaParams,
  Moneda,
  MonedaCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Monedas
 */
export const listMoneda = (params?: MaybeRefOrGetter<ListMonedaParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<MonedaCollectionResponseResponse>({ url: `/simaveh/Monedas`, method: 'GET', params, signal });
};

export const getListMonedaQueryKey = (params?: MaybeRefOrGetter<ListMonedaParams>) => {
  const queryKey = ['simaveh', 'Monedas', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listMoneda>>, ErrorType<void | ErrorResponse>>;
};

export const getListMonedaQueryOptions = <
  TData = Awaited<ReturnType<typeof listMoneda>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListMonedaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListMonedaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMoneda>>> = ({ signal }) => listMoneda(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listMoneda>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMoneda>>, TError> };
};

export type ListMonedaQueryResult = NonNullable<Awaited<ReturnType<typeof listMoneda>>>;
export type ListMonedaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Monedas */
export function useListMoneda<TData = Awaited<ReturnType<typeof listMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  params?: MaybeRefOrGetter<ListMonedaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMoneda>>, TError> } {
  const queryOptions = getListMonedaQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listMoneda>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMoneda>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listMoneda>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Monedas
 */
export const createMoneda = (moneda: MaybeRefOrGetter<Moneda>, signal?: AbortSignal) => {
  moneda = toValue(moneda);

  return httpClient<Moneda>({
    url: `/simaveh/Monedas`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: moneda,
    signal,
  });
};

export const getCreateMonedaMutationKey = () => ['createMoneda'] as const;

export const getCreateMonedaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createMoneda>>,
    TError,
    CreateMonedaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof createMoneda>>, TError, CreateMonedaMutationVariables, TContext> => {
  const mutationKey = getCreateMonedaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createMoneda>>, CreateMonedaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createMoneda(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof createMoneda>>>;
export type CreateMonedaMutationBody = BodyType<Moneda>;
export type CreateMonedaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateMonedaMutationVariables = { data: BodyType<Moneda> };

/** @summary Add new entity to Monedas */
export const useCreateMoneda = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createMoneda>>,
      TError,
      CreateMonedaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof createMoneda>>, TError, CreateMonedaMutationVariables, TContext> => {
  return useMutation(getCreateMonedaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Monedas by key
 */
export const getMoneda = (
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetMonedaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Moneda>({ url: `/simaveh/Monedas('${id}')`, method: 'GET', params, signal });
};

export const getGetMonedaQueryKey = (id: MaybeRefOrGetter<string>, params?: MaybeRefOrGetter<GetMonedaParams>) => {
  const queryKey = ['simaveh', "Monedas('", id, "')", ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getMoneda>>, ErrorType<void | ErrorResponse>>;
};

export const getGetMonedaQueryOptions = <
  TData = Awaited<ReturnType<typeof getMoneda>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetMonedaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetMonedaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMoneda>>> = ({ signal }) => getMoneda(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMoneda>>, TError>;
  };
};

export type GetMonedaQueryResult = NonNullable<Awaited<ReturnType<typeof getMoneda>>>;
export type GetMonedaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Monedas by key */
export function useGetMoneda<TData = Awaited<ReturnType<typeof getMoneda>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetMonedaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMoneda>>, TError> } {
  const queryOptions = getGetMonedaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getMoneda>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMoneda>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getMoneda>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Moneda existente (todas sus propiedades).
 */
export const replaceMoneda = (id: MaybeRefOrGetter<string>, moneda: MaybeRefOrGetter<Moneda>, signal?: AbortSignal) => {
  id = toValue(id);
  moneda = toValue(moneda);

  return httpClient<void>({
    url: `/simaveh/Monedas('${id}')`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: moneda,
    signal,
  });
};

export const getReplaceMonedaMutationKey = () => ['replaceMoneda'] as const;

export const getReplaceMonedaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceMoneda>>,
    TError,
    ReplaceMonedaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceMoneda>>, TError, ReplaceMonedaMutationVariables, TContext> => {
  const mutationKey = getReplaceMonedaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceMoneda>>, ReplaceMonedaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceMoneda(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceMoneda>>>;
export type ReplaceMonedaMutationBody = BodyType<Moneda>;
export type ReplaceMonedaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceMonedaMutationVariables = { id: string; data: BodyType<Moneda> };

/** @summary Reemplaza un/a Moneda existente (todas sus propiedades). */
export const useReplaceMoneda = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceMoneda>>,
      TError,
      ReplaceMonedaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceMoneda>>,
  TError,
  ReplaceMonedaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceMonedaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Monedas
 */
export const deleteMoneda = (id: MaybeRefOrGetter<string>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Monedas('${id}')`, method: 'DELETE', signal });
};

export const getDeleteMonedaMutationKey = () => ['deleteMoneda'] as const;

export const getDeleteMonedaMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteMoneda>>,
    TError,
    DeleteMonedaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteMoneda>>, TError, DeleteMonedaMutationVariables, TContext> => {
  const mutationKey = getDeleteMonedaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteMoneda>>, DeleteMonedaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteMoneda(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMoneda>>>;

export type DeleteMonedaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteMonedaMutationVariables = { id: string };

/** @summary Delete entity from Monedas */
export const useDeleteMoneda = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteMoneda>>,
      TError,
      DeleteMonedaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof deleteMoneda>>, TError, DeleteMonedaMutationVariables, TContext> => {
  return useMutation(getDeleteMonedaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Monedas
 */
export const updateMoneda = (id: MaybeRefOrGetter<string>, moneda: MaybeRefOrGetter<Moneda>, signal?: AbortSignal) => {
  id = toValue(id);
  moneda = toValue(moneda);

  return httpClient<void>({
    url: `/simaveh/Monedas('${id}')`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: moneda,
    signal,
  });
};

export const getUpdateMonedaMutationKey = () => ['updateMoneda'] as const;

export const getUpdateMonedaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateMoneda>>,
    TError,
    UpdateMonedaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof updateMoneda>>, TError, UpdateMonedaMutationVariables, TContext> => {
  const mutationKey = getUpdateMonedaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateMoneda>>, UpdateMonedaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateMoneda(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateMonedaMutationResult = NonNullable<Awaited<ReturnType<typeof updateMoneda>>>;
export type UpdateMonedaMutationBody = BodyType<Moneda>;
export type UpdateMonedaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateMonedaMutationVariables = { id: string; data: BodyType<Moneda> };

/** @summary Update entity in Monedas */
export const useUpdateMoneda = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateMoneda>>,
      TError,
      UpdateMonedaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof updateMoneda>>, TError, UpdateMonedaMutationVariables, TContext> => {
  return useMutation(getUpdateMonedaMutationOptions(options), queryClient);
};
