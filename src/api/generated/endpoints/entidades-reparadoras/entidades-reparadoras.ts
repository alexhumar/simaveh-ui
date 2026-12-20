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
  Direccion,
  EntidadReparadora,
  EntidadReparadoraCollectionResponseResponse,
  EntidadesReparadorasGetDireccionParams,
  EntidadesReparadorasListReparadoresParams,
  EntidadesReparadorasListServiciosReparadoresParams,
  ErrorResponse,
  ErroresValidacion,
  GetEntidadReparadoraParams,
  ListEntidadReparadoraParams,
  ReferenceCreate,
  ReferenceUpdate,
  ReparadorCollectionResponseResponse,
  ServicioReparadorCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from EntidadesReparadoras
 */
export const listEntidadReparadora = (params?: MaybeRefOrGetter<ListEntidadReparadoraParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<EntidadReparadoraCollectionResponseResponse>({
    url: `/simaveh/EntidadesReparadoras`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListEntidadReparadoraQueryKey = (params?: MaybeRefOrGetter<ListEntidadReparadoraParams>) => {
  const queryKey = ['simaveh', 'EntidadesReparadoras', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listEntidadReparadora>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListEntidadReparadoraParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListEntidadReparadoraQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listEntidadReparadora>>> = ({ signal }) =>
    listEntidadReparadora(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listEntidadReparadora>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listEntidadReparadora>>, TError> };
};

export type ListEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof listEntidadReparadora>>>;
export type ListEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from EntidadesReparadoras */
export function useListEntidadReparadora<
  TData = Awaited<ReturnType<typeof listEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListEntidadReparadoraParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listEntidadReparadora>>, TError>;
} {
  const queryOptions = getListEntidadReparadoraQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listEntidadReparadora>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listEntidadReparadora>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listEntidadReparadora>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to EntidadesReparadoras
 */
export const createEntidadReparadora = (
  entidadReparadora: MaybeRefOrGetter<EntidadReparadora>,
  signal?: AbortSignal,
) => {
  entidadReparadora = toValue(entidadReparadora);

  return httpClient<EntidadReparadora>({
    url: `/simaveh/EntidadesReparadoras`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: entidadReparadora,
    signal,
  });
};

export const getCreateEntidadReparadoraMutationKey = () => ['createEntidadReparadora'] as const;

export const getCreateEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createEntidadReparadora>>,
    TError,
    CreateEntidadReparadoraMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createEntidadReparadora>>,
  TError,
  CreateEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getCreateEntidadReparadoraMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createEntidadReparadora>>,
    CreateEntidadReparadoraMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createEntidadReparadora(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof createEntidadReparadora>>>;
export type CreateEntidadReparadoraMutationBody = BodyType<EntidadReparadora>;
export type CreateEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateEntidadReparadoraMutationVariables = { data: BodyType<EntidadReparadora> };

/** @summary Add new entity to EntidadesReparadoras */
export const useCreateEntidadReparadora = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createEntidadReparadora>>,
      TError,
      CreateEntidadReparadoraMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createEntidadReparadora>>,
  TError,
  CreateEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getCreateEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from EntidadesReparadoras by key
 */
export const getEntidadReparadora = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetEntidadReparadoraParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<EntidadReparadora>({ url: `/simaveh/EntidadesReparadoras(${id})`, method: 'GET', params, signal });
};

export const getGetEntidadReparadoraQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetEntidadReparadoraParams>,
) => {
  const queryKey = ['simaveh', 'EntidadesReparadoras(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getEntidadReparadora>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetEntidadReparadoraParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getEntidadReparadora>>> = ({ signal }) =>
    getEntidadReparadora(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getEntidadReparadora>>, TError>;
  };
};

export type GetEntidadReparadoraQueryResult = NonNullable<Awaited<ReturnType<typeof getEntidadReparadora>>>;
export type GetEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from EntidadesReparadoras by key */
export function useGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof getEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetEntidadReparadoraParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getEntidadReparadora>>, TError>;
} {
  const queryOptions = getGetEntidadReparadoraQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getEntidadReparadora>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getEntidadReparadora>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getEntidadReparadora>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a EntidadReparadora existente (todas sus propiedades).
 */
export const replaceEntidadReparadora = (
  id: MaybeRefOrGetter<number>,
  entidadReparadora: MaybeRefOrGetter<EntidadReparadora>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  entidadReparadora = toValue(entidadReparadora);

  return httpClient<void>({
    url: `/simaveh/EntidadesReparadoras(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: entidadReparadora,
    signal,
  });
};

export const getReplaceEntidadReparadoraMutationKey = () => ['replaceEntidadReparadora'] as const;

export const getReplaceEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceEntidadReparadora>>,
    TError,
    ReplaceEntidadReparadoraMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceEntidadReparadora>>,
  TError,
  ReplaceEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceEntidadReparadoraMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceEntidadReparadora>>,
    ReplaceEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceEntidadReparadora(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof replaceEntidadReparadora>>>;
export type ReplaceEntidadReparadoraMutationBody = BodyType<EntidadReparadora>;
export type ReplaceEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceEntidadReparadoraMutationVariables = { id: number; data: BodyType<EntidadReparadora> };

/** @summary Reemplaza un/a EntidadReparadora existente (todas sus propiedades). */
export const useReplaceEntidadReparadora = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceEntidadReparadora>>,
      TError,
      ReplaceEntidadReparadoraMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceEntidadReparadora>>,
  TError,
  ReplaceEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getReplaceEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from EntidadesReparadoras
 */
export const deleteEntidadReparadora = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/EntidadesReparadoras(${id})`, method: 'DELETE', signal });
};

export const getDeleteEntidadReparadoraMutationKey = () => ['deleteEntidadReparadora'] as const;

export const getDeleteEntidadReparadoraMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteEntidadReparadora>>,
    TError,
    DeleteEntidadReparadoraMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteEntidadReparadora>>,
  TError,
  DeleteEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteEntidadReparadoraMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteEntidadReparadora>>,
    DeleteEntidadReparadoraMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteEntidadReparadora(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof deleteEntidadReparadora>>>;

export type DeleteEntidadReparadoraMutationError = ErrorType<void | ErrorResponse>;
export type DeleteEntidadReparadoraMutationVariables = { id: number };

/** @summary Delete entity from EntidadesReparadoras */
export const useDeleteEntidadReparadora = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteEntidadReparadora>>,
      TError,
      DeleteEntidadReparadoraMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteEntidadReparadora>>,
  TError,
  DeleteEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getDeleteEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in EntidadesReparadoras
 */
export const updateEntidadReparadora = (
  id: MaybeRefOrGetter<number>,
  entidadReparadora: MaybeRefOrGetter<EntidadReparadora>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  entidadReparadora = toValue(entidadReparadora);

  return httpClient<void>({
    url: `/simaveh/EntidadesReparadoras(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: entidadReparadora,
    signal,
  });
};

export const getUpdateEntidadReparadoraMutationKey = () => ['updateEntidadReparadora'] as const;

export const getUpdateEntidadReparadoraMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateEntidadReparadora>>,
    TError,
    UpdateEntidadReparadoraMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateEntidadReparadora>>,
  TError,
  UpdateEntidadReparadoraMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateEntidadReparadoraMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateEntidadReparadora>>,
    UpdateEntidadReparadoraMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateEntidadReparadora(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateEntidadReparadoraMutationResult = NonNullable<Awaited<ReturnType<typeof updateEntidadReparadora>>>;
export type UpdateEntidadReparadoraMutationBody = BodyType<EntidadReparadora>;
export type UpdateEntidadReparadoraMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateEntidadReparadoraMutationVariables = { id: number; data: BodyType<EntidadReparadora> };

/** @summary Update entity in EntidadesReparadoras */
export const useUpdateEntidadReparadora = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateEntidadReparadora>>,
      TError,
      UpdateEntidadReparadoraMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateEntidadReparadora>>,
  TError,
  UpdateEntidadReparadoraMutationVariables,
  TContext
> => {
  return useMutation(getUpdateEntidadReparadoraMutationOptions(options), queryClient);
};
/**
 * @summary Get Direccion from EntidadesReparadoras
 */
export const entidadesReparadorasGetDireccion = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasGetDireccionParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Direccion>({
    url: `/simaveh/EntidadesReparadoras(${id})/Direccion`,
    method: 'GET',
    params,
    signal,
  });
};

export const getEntidadesReparadorasGetDireccionQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasGetDireccionParams>,
) => {
  const queryKey = ['simaveh', 'EntidadesReparadoras(', id, ')', 'Direccion', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getEntidadesReparadorasGetDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasGetDireccionParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getEntidadesReparadorasGetDireccionQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>> = ({ signal }) =>
    entidadesReparadorasGetDireccion(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError>;
  };
};

export type EntidadesReparadorasGetDireccionQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>
>;
export type EntidadesReparadorasGetDireccionQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Direccion from EntidadesReparadoras */
export function useEntidadesReparadorasGetDireccion<
  TData = Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasGetDireccionParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError>;
} {
  const queryOptions = getEntidadesReparadorasGetDireccionQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof entidadesReparadorasGetDireccion>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Reparadores from EntidadesReparadoras
 */
export const entidadesReparadorasListReparadores = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasListReparadoresParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ReparadorCollectionResponseResponse>({
    url: `/simaveh/EntidadesReparadoras(${id})/Reparadores`,
    method: 'GET',
    params,
    signal,
  });
};

export const getEntidadesReparadorasListReparadoresQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasListReparadoresParams>,
) => {
  const queryKey = ['simaveh', 'EntidadesReparadoras(', id, ')', 'Reparadores', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getEntidadesReparadorasListReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasListReparadoresParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getEntidadesReparadorasListReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>> = ({ signal }) =>
    entidadesReparadorasListReparadores(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError>;
  };
};

export type EntidadesReparadorasListReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>
>;
export type EntidadesReparadorasListReparadoresQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Reparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasListReparadoresParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError>;
} {
  const queryOptions = getEntidadesReparadorasListReparadoresQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof entidadesReparadorasListReparadores>>,
    TError
  >;

  return query;
}

/**
 * @summary Get ServiciosReparadores from EntidadesReparadoras
 */
export const entidadesReparadorasListServiciosReparadores = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasListServiciosReparadoresParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ServicioReparadorCollectionResponseResponse>({
    url: `/simaveh/EntidadesReparadoras(${id})/ServiciosReparadores`,
    method: 'GET',
    params,
    signal,
  });
};

export const getEntidadesReparadorasListServiciosReparadoresQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasListServiciosReparadoresParams>,
) => {
  const queryKey = [
    'simaveh',
    'EntidadesReparadoras(',
    id,
    ')',
    'ServiciosReparadores',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getEntidadesReparadorasListServiciosReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasListServiciosReparadoresParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getEntidadesReparadorasListServiciosReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>> = ({
    signal,
  }) => entidadesReparadorasListServiciosReparadores(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError>;
  };
};

export type EntidadesReparadorasListServiciosReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>
>;
export type EntidadesReparadorasListServiciosReparadoresQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get ServiciosReparadores from EntidadesReparadoras */
export function useEntidadesReparadorasListServiciosReparadores<
  TData = Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<EntidadesReparadorasListServiciosReparadoresParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError>;
} {
  const queryOptions = getEntidadesReparadorasListServiciosReparadoresQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof entidadesReparadorasListServiciosReparadores>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de EntidadReparadora.
 */
export const entidadesReparadorasDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Reparadores' | 'ServiciosReparadores'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getEntidadesReparadorasDeleteRefMutationKey = () => ['entidadesReparadorasDeleteRef'] as const;

export const getEntidadesReparadorasDeleteRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
    TError,
    EntidadesReparadorasDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
  TError,
  EntidadesReparadorasDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
    EntidadesReparadorasDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return entidadesReparadorasDeleteRef(id, navigationProperty, idRelacionado);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasDeleteRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>
>;

export type EntidadesReparadorasDeleteRefMutationError = ErrorType<void>;
export type EntidadesReparadorasDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Reparadores' | 'ServiciosReparadores';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de EntidadReparadora. */
export const useEntidadesReparadorasDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
      TError,
      EntidadesReparadorasDeleteRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof entidadesReparadorasDeleteRef>>,
  TError,
  EntidadesReparadorasDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getEntidadesReparadorasDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de EntidadReparadora.
 */
export const entidadesReparadorasUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Direccion' | 'TipoEntidadReparadora'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getEntidadesReparadorasUpdateRefMutationKey = () => ['entidadesReparadorasUpdateRef'] as const;

export const getEntidadesReparadorasUpdateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
    TError,
    EntidadesReparadorasUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
  TError,
  EntidadesReparadorasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
    EntidadesReparadorasUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return entidadesReparadorasUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>
>;
export type EntidadesReparadorasUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type EntidadesReparadorasUpdateRefMutationError = ErrorType<void>;
export type EntidadesReparadorasUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Direccion' | 'TipoEntidadReparadora';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de EntidadReparadora. */
export const useEntidadesReparadorasUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
      TError,
      EntidadesReparadorasUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof entidadesReparadorasUpdateRef>>,
  TError,
  EntidadesReparadorasUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getEntidadesReparadorasUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de EntidadReparadora.
 */
export const entidadesReparadorasCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Reparadores' | 'ServiciosReparadores'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/EntidadesReparadoras(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getEntidadesReparadorasCreateRefMutationKey = () => ['entidadesReparadorasCreateRef'] as const;

export const getEntidadesReparadorasCreateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
    TError,
    EntidadesReparadorasCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
  TError,
  EntidadesReparadorasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getEntidadesReparadorasCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
    EntidadesReparadorasCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return entidadesReparadorasCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type EntidadesReparadorasCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>
>;
export type EntidadesReparadorasCreateRefMutationBody = BodyType<ReferenceCreate>;
export type EntidadesReparadorasCreateRefMutationError = ErrorType<void>;
export type EntidadesReparadorasCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Reparadores' | 'ServiciosReparadores';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de EntidadReparadora. */
export const useEntidadesReparadorasCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
      TError,
      EntidadesReparadorasCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof entidadesReparadorasCreateRef>>,
  TError,
  EntidadesReparadorasCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getEntidadesReparadorasCreateRefMutationOptions(options), queryClient);
};
