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
  EquipamientoAirbags,
  EquipamientoAirbagsCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetEquipamientoAirbagsParams,
  ListEquipamientoAirbagsParams,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from EquipamientosAirbags
 */
export const listEquipamientoAirbags = (
  params?: MaybeRefOrGetter<ListEquipamientoAirbagsParams>,
  signal?: AbortSignal,
) => {
  params = toValue(params);

  return httpClient<EquipamientoAirbagsCollectionResponseResponse>({
    url: `/simaveh/EquipamientosAirbags`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListEquipamientoAirbagsQueryKey = (params?: MaybeRefOrGetter<ListEquipamientoAirbagsParams>) => {
  const queryKey = ['simaveh', 'EquipamientosAirbags', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listEquipamientoAirbags>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListEquipamientoAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListEquipamientoAirbagsParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListEquipamientoAirbagsQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listEquipamientoAirbags>>> = ({ signal }) =>
    listEquipamientoAirbags(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listEquipamientoAirbags>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError> };
};

export type ListEquipamientoAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof listEquipamientoAirbags>>>;
export type ListEquipamientoAirbagsQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from EquipamientosAirbags */
export function useListEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListEquipamientoAirbagsParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError>;
} {
  const queryOptions = getListEquipamientoAirbagsQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listEquipamientoAirbags>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to EquipamientosAirbags
 */
export const createEquipamientoAirbags = (
  equipamientoAirbags: MaybeRefOrGetter<EquipamientoAirbags>,
  signal?: AbortSignal,
) => {
  equipamientoAirbags = toValue(equipamientoAirbags);

  return httpClient<EquipamientoAirbags>({
    url: `/simaveh/EquipamientosAirbags`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: equipamientoAirbags,
    signal,
  });
};

export const getCreateEquipamientoAirbagsMutationKey = () => ['createEquipamientoAirbags'] as const;

export const getCreateEquipamientoAirbagsMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createEquipamientoAirbags>>,
    TError,
    CreateEquipamientoAirbagsMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>,
  TError,
  CreateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getCreateEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createEquipamientoAirbags>>,
    CreateEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createEquipamientoAirbags(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>
>;
export type CreateEquipamientoAirbagsMutationBody = BodyType<EquipamientoAirbags>;
export type CreateEquipamientoAirbagsMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateEquipamientoAirbagsMutationVariables = { data: BodyType<EquipamientoAirbags> };

/** @summary Add new entity to EquipamientosAirbags */
export const useCreateEquipamientoAirbags = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createEquipamientoAirbags>>,
      TError,
      CreateEquipamientoAirbagsMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>,
  TError,
  CreateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  return useMutation(getCreateEquipamientoAirbagsMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from EquipamientosAirbags by key
 */
export const getEquipamientoAirbags = (
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetEquipamientoAirbagsParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<EquipamientoAirbags>({
    url: `/simaveh/EquipamientosAirbags('${id}')`,
    method: 'GET',
    params,
    signal,
  });
};

export const getGetEquipamientoAirbagsQueryKey = (
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetEquipamientoAirbagsParams>,
) => {
  const queryKey = ['simaveh', "EquipamientosAirbags('", id, "')", ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getEquipamientoAirbags>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetEquipamientoAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetEquipamientoAirbagsParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetEquipamientoAirbagsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getEquipamientoAirbags>>> = ({ signal }) =>
    getEquipamientoAirbags(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError>;
  };
};

export type GetEquipamientoAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof getEquipamientoAirbags>>>;
export type GetEquipamientoAirbagsQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from EquipamientosAirbags by key */
export function useGetEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<string>,
  params?: MaybeRefOrGetter<GetEquipamientoAirbagsParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError>;
} {
  const queryOptions = getGetEquipamientoAirbagsQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getEquipamientoAirbags>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a EquipamientoAirbags existente (todas sus propiedades).
 */
export const replaceEquipamientoAirbags = (
  id: MaybeRefOrGetter<string>,
  equipamientoAirbags: MaybeRefOrGetter<EquipamientoAirbags>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  equipamientoAirbags = toValue(equipamientoAirbags);

  return httpClient<void>({
    url: `/simaveh/EquipamientosAirbags('${id}')`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: equipamientoAirbags,
    signal,
  });
};

export const getReplaceEquipamientoAirbagsMutationKey = () => ['replaceEquipamientoAirbags'] as const;

export const getReplaceEquipamientoAirbagsMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
    TError,
    ReplaceEquipamientoAirbagsMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
  TError,
  ReplaceEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
    ReplaceEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceEquipamientoAirbags(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>
>;
export type ReplaceEquipamientoAirbagsMutationBody = BodyType<EquipamientoAirbags>;
export type ReplaceEquipamientoAirbagsMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceEquipamientoAirbagsMutationVariables = { id: string; data: BodyType<EquipamientoAirbags> };

/** @summary Reemplaza un/a EquipamientoAirbags existente (todas sus propiedades). */
export const useReplaceEquipamientoAirbags = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
      TError,
      ReplaceEquipamientoAirbagsMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
  TError,
  ReplaceEquipamientoAirbagsMutationVariables,
  TContext
> => {
  return useMutation(getReplaceEquipamientoAirbagsMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from EquipamientosAirbags
 */
export const deleteEquipamientoAirbags = (id: MaybeRefOrGetter<string>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/EquipamientosAirbags('${id}')`, method: 'DELETE', signal });
};

export const getDeleteEquipamientoAirbagsMutationKey = () => ['deleteEquipamientoAirbags'] as const;

export const getDeleteEquipamientoAirbagsMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
    TError,
    DeleteEquipamientoAirbagsMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
  TError,
  DeleteEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
    DeleteEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteEquipamientoAirbags(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>
>;

export type DeleteEquipamientoAirbagsMutationError = ErrorType<void | ErrorResponse>;
export type DeleteEquipamientoAirbagsMutationVariables = { id: string };

/** @summary Delete entity from EquipamientosAirbags */
export const useDeleteEquipamientoAirbags = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
      TError,
      DeleteEquipamientoAirbagsMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
  TError,
  DeleteEquipamientoAirbagsMutationVariables,
  TContext
> => {
  return useMutation(getDeleteEquipamientoAirbagsMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in EquipamientosAirbags
 */
export const updateEquipamientoAirbags = (
  id: MaybeRefOrGetter<string>,
  equipamientoAirbags: MaybeRefOrGetter<EquipamientoAirbags>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  equipamientoAirbags = toValue(equipamientoAirbags);

  return httpClient<void>({
    url: `/simaveh/EquipamientosAirbags('${id}')`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: equipamientoAirbags,
    signal,
  });
};

export const getUpdateEquipamientoAirbagsMutationKey = () => ['updateEquipamientoAirbags'] as const;

export const getUpdateEquipamientoAirbagsMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
    TError,
    UpdateEquipamientoAirbagsMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
  TError,
  UpdateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
    UpdateEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateEquipamientoAirbags(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>
>;
export type UpdateEquipamientoAirbagsMutationBody = BodyType<EquipamientoAirbags>;
export type UpdateEquipamientoAirbagsMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateEquipamientoAirbagsMutationVariables = { id: string; data: BodyType<EquipamientoAirbags> };

/** @summary Update entity in EquipamientosAirbags */
export const useUpdateEquipamientoAirbags = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
      TError,
      UpdateEquipamientoAirbagsMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
  TError,
  UpdateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  return useMutation(getUpdateEquipamientoAirbagsMutationOptions(options), queryClient);
};
