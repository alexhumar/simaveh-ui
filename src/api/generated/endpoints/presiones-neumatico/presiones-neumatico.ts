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
  GetPresionNeumaticoParams,
  ListPresionNeumaticoParams,
  ModeloVehiculoCollectionResponseResponse,
  Neumatico,
  PresionNeumatico,
  PresionNeumaticoCollectionResponseResponse,
  PresionesNeumaticoGetNeumaticoParams,
  PresionesNeumaticoListRecomendacionesModeloVehiculoParams,
  ReferenceCreate,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from PresionesNeumatico
 */
export const listPresionNeumatico = (params?: MaybeRefOrGetter<ListPresionNeumaticoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<PresionNeumaticoCollectionResponseResponse>({
    url: `/simaveh/PresionesNeumatico`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListPresionNeumaticoQueryKey = (params?: MaybeRefOrGetter<ListPresionNeumaticoParams>) => {
  const queryKey = ['simaveh', 'PresionesNeumatico', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listPresionNeumatico>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListPresionNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListPresionNeumaticoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListPresionNeumaticoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPresionNeumatico>>> = ({ signal }) =>
    listPresionNeumatico(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPresionNeumatico>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPresionNeumatico>>, TError> };
};

export type ListPresionNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof listPresionNeumatico>>>;
export type ListPresionNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from PresionesNeumatico */
export function useListPresionNeumatico<
  TData = Awaited<ReturnType<typeof listPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListPresionNeumaticoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPresionNeumatico>>, TError>;
} {
  const queryOptions = getListPresionNeumaticoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listPresionNeumatico>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPresionNeumatico>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listPresionNeumatico>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to PresionesNeumatico
 */
export const createPresionNeumatico = (presionNeumatico: MaybeRefOrGetter<PresionNeumatico>, signal?: AbortSignal) => {
  presionNeumatico = toValue(presionNeumatico);

  return httpClient<PresionNeumatico>({
    url: `/simaveh/PresionesNeumatico`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: presionNeumatico,
    signal,
  });
};

export const getCreatePresionNeumaticoMutationKey = () => ['createPresionNeumatico'] as const;

export const getCreatePresionNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createPresionNeumatico>>,
    TError,
    CreatePresionNeumaticoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createPresionNeumatico>>,
  TError,
  CreatePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getCreatePresionNeumaticoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createPresionNeumatico>>,
    CreatePresionNeumaticoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createPresionNeumatico(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof createPresionNeumatico>>>;
export type CreatePresionNeumaticoMutationBody = BodyType<PresionNeumatico>;
export type CreatePresionNeumaticoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePresionNeumaticoMutationVariables = { data: BodyType<PresionNeumatico> };

/** @summary Add new entity to PresionesNeumatico */
export const useCreatePresionNeumatico = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPresionNeumatico>>,
      TError,
      CreatePresionNeumaticoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createPresionNeumatico>>,
  TError,
  CreatePresionNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getCreatePresionNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from PresionesNeumatico by key
 */
export const getPresionNeumatico = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPresionNeumaticoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<PresionNeumatico>({ url: `/simaveh/PresionesNeumatico(${id})`, method: 'GET', params, signal });
};

export const getGetPresionNeumaticoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPresionNeumaticoParams>,
) => {
  const queryKey = ['simaveh', 'PresionesNeumatico(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getPresionNeumatico>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetPresionNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPresionNeumaticoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetPresionNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPresionNeumatico>>> = ({ signal }) =>
    getPresionNeumatico(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPresionNeumatico>>, TError>;
  };
};

export type GetPresionNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof getPresionNeumatico>>>;
export type GetPresionNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from PresionesNeumatico by key */
export function useGetPresionNeumatico<
  TData = Awaited<ReturnType<typeof getPresionNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPresionNeumaticoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPresionNeumatico>>, TError>;
} {
  const queryOptions = getGetPresionNeumaticoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getPresionNeumatico>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPresionNeumatico>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getPresionNeumatico>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a PresionNeumatico existente (todas sus propiedades).
 */
export const replacePresionNeumatico = (
  id: MaybeRefOrGetter<number>,
  presionNeumatico: MaybeRefOrGetter<PresionNeumatico>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  presionNeumatico = toValue(presionNeumatico);

  return httpClient<void>({
    url: `/simaveh/PresionesNeumatico(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: presionNeumatico,
    signal,
  });
};

export const getReplacePresionNeumaticoMutationKey = () => ['replacePresionNeumatico'] as const;

export const getReplacePresionNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePresionNeumatico>>,
    TError,
    ReplacePresionNeumaticoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replacePresionNeumatico>>,
  TError,
  ReplacePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePresionNeumaticoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replacePresionNeumatico>>,
    ReplacePresionNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replacePresionNeumatico(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof replacePresionNeumatico>>>;
export type ReplacePresionNeumaticoMutationBody = BodyType<PresionNeumatico>;
export type ReplacePresionNeumaticoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePresionNeumaticoMutationVariables = { id: number; data: BodyType<PresionNeumatico> };

/** @summary Reemplaza un/a PresionNeumatico existente (todas sus propiedades). */
export const useReplacePresionNeumatico = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePresionNeumatico>>,
      TError,
      ReplacePresionNeumaticoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replacePresionNeumatico>>,
  TError,
  ReplacePresionNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getReplacePresionNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from PresionesNeumatico
 */
export const deletePresionNeumatico = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/PresionesNeumatico(${id})`, method: 'DELETE', signal });
};

export const getDeletePresionNeumaticoMutationKey = () => ['deletePresionNeumatico'] as const;

export const getDeletePresionNeumaticoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deletePresionNeumatico>>,
    TError,
    DeletePresionNeumaticoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deletePresionNeumatico>>,
  TError,
  DeletePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getDeletePresionNeumaticoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deletePresionNeumatico>>,
    DeletePresionNeumaticoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deletePresionNeumatico(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof deletePresionNeumatico>>>;

export type DeletePresionNeumaticoMutationError = ErrorType<void | ErrorResponse>;
export type DeletePresionNeumaticoMutationVariables = { id: number };

/** @summary Delete entity from PresionesNeumatico */
export const useDeletePresionNeumatico = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePresionNeumatico>>,
      TError,
      DeletePresionNeumaticoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deletePresionNeumatico>>,
  TError,
  DeletePresionNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getDeletePresionNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in PresionesNeumatico
 */
export const updatePresionNeumatico = (
  id: MaybeRefOrGetter<number>,
  presionNeumatico: MaybeRefOrGetter<PresionNeumatico>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  presionNeumatico = toValue(presionNeumatico);

  return httpClient<void>({
    url: `/simaveh/PresionesNeumatico(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: presionNeumatico,
    signal,
  });
};

export const getUpdatePresionNeumaticoMutationKey = () => ['updatePresionNeumatico'] as const;

export const getUpdatePresionNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updatePresionNeumatico>>,
    TError,
    UpdatePresionNeumaticoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updatePresionNeumatico>>,
  TError,
  UpdatePresionNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdatePresionNeumaticoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updatePresionNeumatico>>,
    UpdatePresionNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updatePresionNeumatico(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePresionNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof updatePresionNeumatico>>>;
export type UpdatePresionNeumaticoMutationBody = BodyType<PresionNeumatico>;
export type UpdatePresionNeumaticoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePresionNeumaticoMutationVariables = { id: number; data: BodyType<PresionNeumatico> };

/** @summary Update entity in PresionesNeumatico */
export const useUpdatePresionNeumatico = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePresionNeumatico>>,
      TError,
      UpdatePresionNeumaticoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updatePresionNeumatico>>,
  TError,
  UpdatePresionNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getUpdatePresionNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Get Neumatico from PresionesNeumatico
 */
export const presionesNeumaticoGetNeumatico = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PresionesNeumaticoGetNeumaticoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Neumatico>({ url: `/simaveh/PresionesNeumatico(${id})/Neumatico`, method: 'GET', params, signal });
};

export const getPresionesNeumaticoGetNeumaticoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PresionesNeumaticoGetNeumaticoParams>,
) => {
  const queryKey = ['simaveh', 'PresionesNeumatico(', id, ')', 'Neumatico', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getPresionesNeumaticoGetNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PresionesNeumaticoGetNeumaticoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getPresionesNeumaticoGetNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>> = ({ signal }) =>
    presionesNeumaticoGetNeumatico(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError>;
  };
};

export type PresionesNeumaticoGetNeumaticoQueryResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>
>;
export type PresionesNeumaticoGetNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Neumatico from PresionesNeumatico */
export function usePresionesNeumaticoGetNeumatico<
  TData = Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PresionesNeumaticoGetNeumaticoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError>;
} {
  const queryOptions = getPresionesNeumaticoGetNeumaticoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof presionesNeumaticoGetNeumatico>>,
    TError
  >;

  return query;
}

/**
 * @summary Get RecomendacionesModeloVehiculo from PresionesNeumatico
 */
export const presionesNeumaticoListRecomendacionesModeloVehiculo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PresionesNeumaticoListRecomendacionesModeloVehiculoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ModeloVehiculoCollectionResponseResponse>({
    url: `/simaveh/PresionesNeumatico(${id})/RecomendacionesModeloVehiculo`,
    method: 'GET',
    params,
    signal,
  });
};

export const getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PresionesNeumaticoListRecomendacionesModeloVehiculoParams>,
) => {
  const queryKey = [
    'simaveh',
    'PresionesNeumatico(',
    id,
    ')',
    'RecomendacionesModeloVehiculo',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PresionesNeumaticoListRecomendacionesModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>> = ({
    signal,
  }) => presionesNeumaticoListRecomendacionesModeloVehiculo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<
    Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  > & {
    queryKey: DataTag<
      QueryKey,
      Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
      TError
    >;
  };
};

export type PresionesNeumaticoListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>
>;
export type PresionesNeumaticoListRecomendacionesModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RecomendacionesModeloVehiculo from PresionesNeumatico */
export function usePresionesNeumaticoListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PresionesNeumaticoListRecomendacionesModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>, TError>;
} {
  const queryOptions = getPresionesNeumaticoListRecomendacionesModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<
      QueryKey,
      Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
      TError
    >;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof presionesNeumaticoListRecomendacionesModeloVehiculo>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de PresionNeumatico.
 */
export const presionesNeumaticoDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'RecomendacionesModeloVehiculo'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getPresionesNeumaticoDeleteRefMutationKey = () => ['presionesNeumaticoDeleteRef'] as const;

export const getPresionesNeumaticoDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
    TError,
    PresionesNeumaticoDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
  TError,
  PresionesNeumaticoDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
    PresionesNeumaticoDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return presionesNeumaticoDeleteRef(id, navigationProperty, idRelacionado);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoDeleteRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>
>;

export type PresionesNeumaticoDeleteRefMutationError = ErrorType<void>;
export type PresionesNeumaticoDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de PresionNeumatico. */
export const usePresionesNeumaticoDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
      TError,
      PresionesNeumaticoDeleteRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof presionesNeumaticoDeleteRef>>,
  TError,
  PresionesNeumaticoDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getPresionesNeumaticoDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de PresionNeumatico.
 */
export const presionesNeumaticoUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Neumatico'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getPresionesNeumaticoUpdateRefMutationKey = () => ['presionesNeumaticoUpdateRef'] as const;

export const getPresionesNeumaticoUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
    TError,
    PresionesNeumaticoUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
  TError,
  PresionesNeumaticoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
    PresionesNeumaticoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return presionesNeumaticoUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>
>;
export type PresionesNeumaticoUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type PresionesNeumaticoUpdateRefMutationError = ErrorType<void>;
export type PresionesNeumaticoUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Neumatico';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de PresionNeumatico. */
export const usePresionesNeumaticoUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
      TError,
      PresionesNeumaticoUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof presionesNeumaticoUpdateRef>>,
  TError,
  PresionesNeumaticoUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getPresionesNeumaticoUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de PresionNeumatico.
 */
export const presionesNeumaticoCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'RecomendacionesModeloVehiculo'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/PresionesNeumatico(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getPresionesNeumaticoCreateRefMutationKey = () => ['presionesNeumaticoCreateRef'] as const;

export const getPresionesNeumaticoCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
    TError,
    PresionesNeumaticoCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
  TError,
  PresionesNeumaticoCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPresionesNeumaticoCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
    PresionesNeumaticoCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return presionesNeumaticoCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PresionesNeumaticoCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>
>;
export type PresionesNeumaticoCreateRefMutationBody = BodyType<ReferenceCreate>;
export type PresionesNeumaticoCreateRefMutationError = ErrorType<void>;
export type PresionesNeumaticoCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de PresionNeumatico. */
export const usePresionesNeumaticoCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
      TError,
      PresionesNeumaticoCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof presionesNeumaticoCreateRef>>,
  TError,
  PresionesNeumaticoCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getPresionesNeumaticoCreateRefMutationOptions(options), queryClient);
};
