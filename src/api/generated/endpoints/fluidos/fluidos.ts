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
  Fluido,
  FluidoCollectionResponseResponse,
  GetFluidoParams,
  ListFluidoParams,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Fluidos
 */
export const listFluido = (params?: MaybeRefOrGetter<ListFluidoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<FluidoCollectionResponseResponse>({ url: `/simaveh/Fluidos`, method: 'GET', params, signal });
};

export const getListFluidoQueryKey = (params?: MaybeRefOrGetter<ListFluidoParams>) => {
  const queryKey = ['simaveh', 'Fluidos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listFluido>>, ErrorType<void | ErrorResponse>>;
};

export const getListFluidoQueryOptions = <
  TData = Awaited<ReturnType<typeof listFluido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListFluidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListFluidoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listFluido>>> = ({ signal }) => listFluido(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listFluido>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listFluido>>, TError> };
};

export type ListFluidoQueryResult = NonNullable<Awaited<ReturnType<typeof listFluido>>>;
export type ListFluidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Fluidos */
export function useListFluido<TData = Awaited<ReturnType<typeof listFluido>>, TError = ErrorType<void | ErrorResponse>>(
  params?: MaybeRefOrGetter<ListFluidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listFluido>>, TError> } {
  const queryOptions = getListFluidoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listFluido>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listFluido>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listFluido>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Fluidos
 */
export const createFluido = (fluido: MaybeRefOrGetter<Fluido>, signal?: AbortSignal) => {
  fluido = toValue(fluido);

  return httpClient<Fluido>({
    url: `/simaveh/Fluidos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: fluido,
    signal,
  });
};

export const getCreateFluidoMutationKey = () => ['createFluido'] as const;

export const getCreateFluidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createFluido>>,
    TError,
    CreateFluidoMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof createFluido>>, TError, CreateFluidoMutationVariables, TContext> => {
  const mutationKey = getCreateFluidoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createFluido>>, CreateFluidoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createFluido(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof createFluido>>>;
export type CreateFluidoMutationBody = BodyType<Fluido>;
export type CreateFluidoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateFluidoMutationVariables = { data: BodyType<Fluido> };

/** @summary Add new entity to Fluidos */
export const useCreateFluido = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createFluido>>,
      TError,
      CreateFluidoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof createFluido>>, TError, CreateFluidoMutationVariables, TContext> => {
  return useMutation(getCreateFluidoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Fluidos by key
 */
export const getFluido = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetFluidoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Fluido>({ url: `/simaveh/Fluidos(${id})`, method: 'GET', params, signal });
};

export const getGetFluidoQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetFluidoParams>) => {
  const queryKey = ['simaveh', 'Fluidos(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getFluido>>, ErrorType<void | ErrorResponse>>;
};

export const getGetFluidoQueryOptions = <
  TData = Awaited<ReturnType<typeof getFluido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetFluidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetFluidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getFluido>>> = ({ signal }) => getFluido(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getFluido>>, TError>;
  };
};

export type GetFluidoQueryResult = NonNullable<Awaited<ReturnType<typeof getFluido>>>;
export type GetFluidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Fluidos by key */
export function useGetFluido<TData = Awaited<ReturnType<typeof getFluido>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetFluidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getFluido>>, TError> } {
  const queryOptions = getGetFluidoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getFluido>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getFluido>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getFluido>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Fluido existente (todas sus propiedades).
 */
export const replaceFluido = (id: MaybeRefOrGetter<number>, fluido: MaybeRefOrGetter<Fluido>, signal?: AbortSignal) => {
  id = toValue(id);
  fluido = toValue(fluido);

  return httpClient<void>({
    url: `/simaveh/Fluidos(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: fluido,
    signal,
  });
};

export const getReplaceFluidoMutationKey = () => ['replaceFluido'] as const;

export const getReplaceFluidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceFluido>>,
    TError,
    ReplaceFluidoMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceFluido>>, TError, ReplaceFluidoMutationVariables, TContext> => {
  const mutationKey = getReplaceFluidoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceFluido>>, ReplaceFluidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceFluido(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceFluido>>>;
export type ReplaceFluidoMutationBody = BodyType<Fluido>;
export type ReplaceFluidoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceFluidoMutationVariables = { id: number; data: BodyType<Fluido> };

/** @summary Reemplaza un/a Fluido existente (todas sus propiedades). */
export const useReplaceFluido = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceFluido>>,
      TError,
      ReplaceFluidoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceFluido>>,
  TError,
  ReplaceFluidoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceFluidoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Fluidos
 */
export const deleteFluido = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Fluidos(${id})`, method: 'DELETE', signal });
};

export const getDeleteFluidoMutationKey = () => ['deleteFluido'] as const;

export const getDeleteFluidoMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteFluido>>,
    TError,
    DeleteFluidoMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteFluido>>, TError, DeleteFluidoMutationVariables, TContext> => {
  const mutationKey = getDeleteFluidoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteFluido>>, DeleteFluidoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteFluido(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteFluido>>>;

export type DeleteFluidoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteFluidoMutationVariables = { id: number };

/** @summary Delete entity from Fluidos */
export const useDeleteFluido = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteFluido>>,
      TError,
      DeleteFluidoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof deleteFluido>>, TError, DeleteFluidoMutationVariables, TContext> => {
  return useMutation(getDeleteFluidoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Fluidos
 */
export const updateFluido = (id: MaybeRefOrGetter<number>, fluido: MaybeRefOrGetter<Fluido>, signal?: AbortSignal) => {
  id = toValue(id);
  fluido = toValue(fluido);

  return httpClient<void>({
    url: `/simaveh/Fluidos(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: fluido,
    signal,
  });
};

export const getUpdateFluidoMutationKey = () => ['updateFluido'] as const;

export const getUpdateFluidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateFluido>>,
    TError,
    UpdateFluidoMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof updateFluido>>, TError, UpdateFluidoMutationVariables, TContext> => {
  const mutationKey = getUpdateFluidoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateFluido>>, UpdateFluidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateFluido(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateFluidoMutationResult = NonNullable<Awaited<ReturnType<typeof updateFluido>>>;
export type UpdateFluidoMutationBody = BodyType<Fluido>;
export type UpdateFluidoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateFluidoMutationVariables = { id: number; data: BodyType<Fluido> };

/** @summary Update entity in Fluidos */
export const useUpdateFluido = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateFluido>>,
      TError,
      UpdateFluidoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof updateFluido>>, TError, UpdateFluidoMutationVariables, TContext> => {
  return useMutation(getUpdateFluidoMutationOptions(options), queryClient);
};
