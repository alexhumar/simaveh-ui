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
  GetTipoCambioParams,
  ListTipoCambioParams,
  Moneda,
  ReferenceUpdate,
  TipoCambio,
  TipoCambioCollectionResponseResponse,
  TiposCambioGetMonedaDestinoParams,
  TiposCambioGetMonedaOrigenParams,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from TiposCambio
 */
export const listTipoCambio = (params?: MaybeRefOrGetter<ListTipoCambioParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<TipoCambioCollectionResponseResponse>({
    url: `/simaveh/TiposCambio`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListTipoCambioQueryKey = (params?: MaybeRefOrGetter<ListTipoCambioParams>) => {
  const queryKey = ['simaveh', 'TiposCambio', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listTipoCambio>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListTipoCambioQueryOptions = <
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoCambioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListTipoCambioQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTipoCambio>>> = ({ signal }) =>
    listTipoCambio(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTipoCambio>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoCambio>>, TError> };
};

export type ListTipoCambioQueryResult = NonNullable<Awaited<ReturnType<typeof listTipoCambio>>>;
export type ListTipoCambioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from TiposCambio */
export function useListTipoCambio<
  TData = Awaited<ReturnType<typeof listTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTipoCambioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoCambio>>, TError>;
} {
  const queryOptions = getListTipoCambioQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listTipoCambio>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTipoCambio>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listTipoCambio>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to TiposCambio
 */
export const createTipoCambio = (tipoCambio: MaybeRefOrGetter<TipoCambio>, signal?: AbortSignal) => {
  tipoCambio = toValue(tipoCambio);

  return httpClient<TipoCambio>({
    url: `/simaveh/TiposCambio`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: tipoCambio,
    signal,
  });
};

export const getCreateTipoCambioMutationKey = () => ['createTipoCambio'] as const;

export const getCreateTipoCambioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTipoCambio>>,
    TError,
    CreateTipoCambioMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTipoCambio>>,
  TError,
  CreateTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTipoCambioMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createTipoCambio>>,
    CreateTipoCambioMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createTipoCambio(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof createTipoCambio>>>;
export type CreateTipoCambioMutationBody = BodyType<TipoCambio>;
export type CreateTipoCambioMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTipoCambioMutationVariables = { data: BodyType<TipoCambio> };

/** @summary Add new entity to TiposCambio */
export const useCreateTipoCambio = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTipoCambio>>,
      TError,
      CreateTipoCambioMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createTipoCambio>>,
  TError,
  CreateTipoCambioMutationVariables,
  TContext
> => {
  return useMutation(getCreateTipoCambioMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from TiposCambio by key
 */
export const getTipoCambio = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoCambioParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TipoCambio>({ url: `/simaveh/TiposCambio(${id})`, method: 'GET', params, signal });
};

export const getGetTipoCambioQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoCambioParams>,
) => {
  const queryKey = ['simaveh', 'TiposCambio(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getTipoCambio>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetTipoCambioQueryOptions = <
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoCambioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetTipoCambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTipoCambio>>> = ({ signal }) =>
    getTipoCambio(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoCambio>>, TError>;
  };
};

export type GetTipoCambioQueryResult = NonNullable<Awaited<ReturnType<typeof getTipoCambio>>>;
export type GetTipoCambioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from TiposCambio by key */
export function useGetTipoCambio<
  TData = Awaited<ReturnType<typeof getTipoCambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTipoCambioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoCambio>>, TError>;
} {
  const queryOptions = getGetTipoCambioQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getTipoCambio>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTipoCambio>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getTipoCambio>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a TipoCambio existente (todas sus propiedades).
 */
export const replaceTipoCambio = (
  id: MaybeRefOrGetter<number>,
  tipoCambio: MaybeRefOrGetter<TipoCambio>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoCambio = toValue(tipoCambio);

  return httpClient<void>({
    url: `/simaveh/TiposCambio(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: tipoCambio,
    signal,
  });
};

export const getReplaceTipoCambioMutationKey = () => ['replaceTipoCambio'] as const;

export const getReplaceTipoCambioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTipoCambio>>,
    TError,
    ReplaceTipoCambioMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTipoCambio>>,
  TError,
  ReplaceTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTipoCambioMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceTipoCambio>>,
    ReplaceTipoCambioMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceTipoCambio(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTipoCambio>>>;
export type ReplaceTipoCambioMutationBody = BodyType<TipoCambio>;
export type ReplaceTipoCambioMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTipoCambioMutationVariables = { id: number; data: BodyType<TipoCambio> };

/** @summary Reemplaza un/a TipoCambio existente (todas sus propiedades). */
export const useReplaceTipoCambio = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTipoCambio>>,
      TError,
      ReplaceTipoCambioMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceTipoCambio>>,
  TError,
  ReplaceTipoCambioMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTipoCambioMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from TiposCambio
 */
export const deleteTipoCambio = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/TiposCambio(${id})`, method: 'DELETE', signal });
};

export const getDeleteTipoCambioMutationKey = () => ['deleteTipoCambio'] as const;

export const getDeleteTipoCambioMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTipoCambio>>,
    TError,
    DeleteTipoCambioMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTipoCambio>>,
  TError,
  DeleteTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTipoCambioMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteTipoCambio>>,
    DeleteTipoCambioMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteTipoCambio(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTipoCambio>>>;

export type DeleteTipoCambioMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTipoCambioMutationVariables = { id: number };

/** @summary Delete entity from TiposCambio */
export const useDeleteTipoCambio = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTipoCambio>>,
      TError,
      DeleteTipoCambioMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteTipoCambio>>,
  TError,
  DeleteTipoCambioMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTipoCambioMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in TiposCambio
 */
export const updateTipoCambio = (
  id: MaybeRefOrGetter<number>,
  tipoCambio: MaybeRefOrGetter<TipoCambio>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  tipoCambio = toValue(tipoCambio);

  return httpClient<void>({
    url: `/simaveh/TiposCambio(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: tipoCambio,
    signal,
  });
};

export const getUpdateTipoCambioMutationKey = () => ['updateTipoCambio'] as const;

export const getUpdateTipoCambioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTipoCambio>>,
    TError,
    UpdateTipoCambioMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTipoCambio>>,
  TError,
  UpdateTipoCambioMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTipoCambioMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateTipoCambio>>,
    UpdateTipoCambioMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateTipoCambio(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTipoCambioMutationResult = NonNullable<Awaited<ReturnType<typeof updateTipoCambio>>>;
export type UpdateTipoCambioMutationBody = BodyType<TipoCambio>;
export type UpdateTipoCambioMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTipoCambioMutationVariables = { id: number; data: BodyType<TipoCambio> };

/** @summary Update entity in TiposCambio */
export const useUpdateTipoCambio = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTipoCambio>>,
      TError,
      UpdateTipoCambioMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateTipoCambio>>,
  TError,
  UpdateTipoCambioMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTipoCambioMutationOptions(options), queryClient);
};
/**
 * @summary Get MonedaDestino from TiposCambio
 */
export const tiposCambioGetMonedaDestino = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TiposCambioGetMonedaDestinoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Moneda>({ url: `/simaveh/TiposCambio(${id})/MonedaDestino`, method: 'GET', params, signal });
};

export const getTiposCambioGetMonedaDestinoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TiposCambioGetMonedaDestinoParams>,
) => {
  const queryKey = ['simaveh', 'TiposCambio(', id, ')', 'MonedaDestino', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getTiposCambioGetMonedaDestinoQueryOptions = <
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TiposCambioGetMonedaDestinoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getTiposCambioGetMonedaDestinoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>> = ({ signal }) =>
    tiposCambioGetMonedaDestino(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError>;
  };
};

export type TiposCambioGetMonedaDestinoQueryResult = NonNullable<
  Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>
>;
export type TiposCambioGetMonedaDestinoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get MonedaDestino from TiposCambio */
export function useTiposCambioGetMonedaDestino<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TiposCambioGetMonedaDestinoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError>;
} {
  const queryOptions = getTiposCambioGetMonedaDestinoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof tiposCambioGetMonedaDestino>>,
    TError
  >;

  return query;
}

/**
 * @summary Get MonedaOrigen from TiposCambio
 */
export const tiposCambioGetMonedaOrigen = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TiposCambioGetMonedaOrigenParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Moneda>({ url: `/simaveh/TiposCambio(${id})/MonedaOrigen`, method: 'GET', params, signal });
};

export const getTiposCambioGetMonedaOrigenQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TiposCambioGetMonedaOrigenParams>,
) => {
  const queryKey = ['simaveh', 'TiposCambio(', id, ')', 'MonedaOrigen', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getTiposCambioGetMonedaOrigenQueryOptions = <
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TiposCambioGetMonedaOrigenParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getTiposCambioGetMonedaOrigenQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>> = ({ signal }) =>
    tiposCambioGetMonedaOrigen(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError>;
  };
};

export type TiposCambioGetMonedaOrigenQueryResult = NonNullable<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>>;
export type TiposCambioGetMonedaOrigenQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get MonedaOrigen from TiposCambio */
export function useTiposCambioGetMonedaOrigen<
  TData = Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TiposCambioGetMonedaOrigenParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError>;
} {
  const queryOptions = getTiposCambioGetMonedaOrigenQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof tiposCambioGetMonedaOrigen>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de TipoCambio.
 */
export const tiposCambioUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'MonedaDestino' | 'MonedaOrigen'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/TiposCambio(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getTiposCambioUpdateRefMutationKey = () => ['tiposCambioUpdateRef'] as const;

export const getTiposCambioUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
    TError,
    TiposCambioUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
  TError,
  TiposCambioUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getTiposCambioUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
    TiposCambioUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return tiposCambioUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type TiposCambioUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof tiposCambioUpdateRef>>>;
export type TiposCambioUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type TiposCambioUpdateRefMutationError = ErrorType<void>;
export type TiposCambioUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'MonedaDestino' | 'MonedaOrigen';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de TipoCambio. */
export const useTiposCambioUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
      TError,
      TiposCambioUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof tiposCambioUpdateRef>>,
  TError,
  TiposCambioUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getTiposCambioUpdateRefMutationOptions(options), queryClient);
};
