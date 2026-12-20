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
  GetMantenimientoParams,
  ListMantenimientoParams,
  Mantenimiento,
  MantenimientoCollectionResponseResponse,
  MantenimientosGetMonedaMontoRecambioParams,
  MantenimientosGetRecambioParams,
  MantenimientosGetReparadorParams,
  MantenimientosGetServicioReparadorParams,
  Moneda,
  Recambio,
  ReferenceUpdate,
  Reparador,
  ServicioReparador,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Mantenimientos
 */
export const listMantenimiento = (params?: MaybeRefOrGetter<ListMantenimientoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<MantenimientoCollectionResponseResponse>({
    url: `/simaveh/Mantenimientos`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListMantenimientoQueryKey = (params?: MaybeRefOrGetter<ListMantenimientoParams>) => {
  const queryKey = ['simaveh', 'Mantenimientos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listMantenimiento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListMantenimientoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListMantenimientoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMantenimiento>>> = ({ signal }) =>
    listMantenimiento(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listMantenimiento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMantenimiento>>, TError> };
};

export type ListMantenimientoQueryResult = NonNullable<Awaited<ReturnType<typeof listMantenimiento>>>;
export type ListMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Mantenimientos */
export function useListMantenimiento<
  TData = Awaited<ReturnType<typeof listMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListMantenimientoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMantenimiento>>, TError>;
} {
  const queryOptions = getListMantenimientoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listMantenimiento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMantenimiento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listMantenimiento>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to Mantenimientos
 */
export const createMantenimiento = (mantenimiento: MaybeRefOrGetter<Mantenimiento>, signal?: AbortSignal) => {
  mantenimiento = toValue(mantenimiento);

  return httpClient<Mantenimiento>({
    url: `/simaveh/Mantenimientos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: mantenimiento,
    signal,
  });
};

export const getCreateMantenimientoMutationKey = () => ['createMantenimiento'] as const;

export const getCreateMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createMantenimiento>>,
    TError,
    CreateMantenimientoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createMantenimiento>>,
  TError,
  CreateMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateMantenimientoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createMantenimiento>>,
    CreateMantenimientoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createMantenimiento(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof createMantenimiento>>>;
export type CreateMantenimientoMutationBody = BodyType<Mantenimiento>;
export type CreateMantenimientoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateMantenimientoMutationVariables = { data: BodyType<Mantenimiento> };

/** @summary Add new entity to Mantenimientos */
export const useCreateMantenimiento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createMantenimiento>>,
      TError,
      CreateMantenimientoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createMantenimiento>>,
  TError,
  CreateMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getCreateMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Mantenimientos by key
 */
export const getMantenimiento = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetMantenimientoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Mantenimiento>({ url: `/simaveh/Mantenimientos(${id})`, method: 'GET', params, signal });
};

export const getGetMantenimientoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetMantenimientoParams>,
) => {
  const queryKey = ['simaveh', 'Mantenimientos(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getMantenimiento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetMantenimientoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMantenimiento>>> = ({ signal }) =>
    getMantenimiento(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMantenimiento>>, TError>;
  };
};

export type GetMantenimientoQueryResult = NonNullable<Awaited<ReturnType<typeof getMantenimiento>>>;
export type GetMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Mantenimientos by key */
export function useGetMantenimiento<
  TData = Awaited<ReturnType<typeof getMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetMantenimientoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMantenimiento>>, TError>;
} {
  const queryOptions = getGetMantenimientoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getMantenimiento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMantenimiento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getMantenimiento>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a Mantenimiento existente (todas sus propiedades).
 */
export const replaceMantenimiento = (
  id: MaybeRefOrGetter<number>,
  mantenimiento: MaybeRefOrGetter<Mantenimiento>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  mantenimiento = toValue(mantenimiento);

  return httpClient<void>({
    url: `/simaveh/Mantenimientos(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: mantenimiento,
    signal,
  });
};

export const getReplaceMantenimientoMutationKey = () => ['replaceMantenimiento'] as const;

export const getReplaceMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceMantenimiento>>,
    TError,
    ReplaceMantenimientoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceMantenimiento>>,
  TError,
  ReplaceMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceMantenimientoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceMantenimiento>>,
    ReplaceMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceMantenimiento(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceMantenimiento>>>;
export type ReplaceMantenimientoMutationBody = BodyType<Mantenimiento>;
export type ReplaceMantenimientoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceMantenimientoMutationVariables = { id: number; data: BodyType<Mantenimiento> };

/** @summary Reemplaza un/a Mantenimiento existente (todas sus propiedades). */
export const useReplaceMantenimiento = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceMantenimiento>>,
      TError,
      ReplaceMantenimientoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceMantenimiento>>,
  TError,
  ReplaceMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Mantenimientos
 */
export const deleteMantenimiento = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Mantenimientos(${id})`, method: 'DELETE', signal });
};

export const getDeleteMantenimientoMutationKey = () => ['deleteMantenimiento'] as const;

export const getDeleteMantenimientoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteMantenimiento>>,
    TError,
    DeleteMantenimientoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteMantenimiento>>,
  TError,
  DeleteMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteMantenimientoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteMantenimiento>>,
    DeleteMantenimientoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteMantenimiento(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMantenimiento>>>;

export type DeleteMantenimientoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteMantenimientoMutationVariables = { id: number };

/** @summary Delete entity from Mantenimientos */
export const useDeleteMantenimiento = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteMantenimiento>>,
      TError,
      DeleteMantenimientoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteMantenimiento>>,
  TError,
  DeleteMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Mantenimientos
 */
export const updateMantenimiento = (
  id: MaybeRefOrGetter<number>,
  mantenimiento: MaybeRefOrGetter<Mantenimiento>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  mantenimiento = toValue(mantenimiento);

  return httpClient<void>({
    url: `/simaveh/Mantenimientos(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: mantenimiento,
    signal,
  });
};

export const getUpdateMantenimientoMutationKey = () => ['updateMantenimiento'] as const;

export const getUpdateMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateMantenimiento>>,
    TError,
    UpdateMantenimientoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateMantenimiento>>,
  TError,
  UpdateMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateMantenimientoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateMantenimiento>>,
    UpdateMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateMantenimiento(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateMantenimientoMutationResult = NonNullable<Awaited<ReturnType<typeof updateMantenimiento>>>;
export type UpdateMantenimientoMutationBody = BodyType<Mantenimiento>;
export type UpdateMantenimientoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateMantenimientoMutationVariables = { id: number; data: BodyType<Mantenimiento> };

/** @summary Update entity in Mantenimientos */
export const useUpdateMantenimiento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateMantenimiento>>,
      TError,
      UpdateMantenimientoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateMantenimiento>>,
  TError,
  UpdateMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Get MonedaMontoRecambio from Mantenimientos
 */
export const mantenimientosGetMonedaMontoRecambio = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetMonedaMontoRecambioParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Moneda>({
    url: `/simaveh/Mantenimientos(${id})/MonedaMontoRecambio`,
    method: 'GET',
    params,
    signal,
  });
};

export const getMantenimientosGetMonedaMontoRecambioQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetMonedaMontoRecambioParams>,
) => {
  const queryKey = ['simaveh', 'Mantenimientos(', id, ')', 'MonedaMontoRecambio', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getMantenimientosGetMonedaMontoRecambioQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetMonedaMontoRecambioParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getMantenimientosGetMonedaMontoRecambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>> = ({ signal }) =>
    mantenimientosGetMonedaMontoRecambio(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError>;
  };
};

export type MantenimientosGetMonedaMontoRecambioQueryResult = NonNullable<
  Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>
>;
export type MantenimientosGetMonedaMontoRecambioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get MonedaMontoRecambio from Mantenimientos */
export function useMantenimientosGetMonedaMontoRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetMonedaMontoRecambioParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError>;
} {
  const queryOptions = getMantenimientosGetMonedaMontoRecambioQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof mantenimientosGetMonedaMontoRecambio>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Recambio from Mantenimientos
 */
export const mantenimientosGetRecambio = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetRecambioParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Recambio>({ url: `/simaveh/Mantenimientos(${id})/Recambio`, method: 'GET', params, signal });
};

export const getMantenimientosGetRecambioQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetRecambioParams>,
) => {
  const queryKey = ['simaveh', 'Mantenimientos(', id, ')', 'Recambio', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getMantenimientosGetRecambioQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetRecambioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getMantenimientosGetRecambioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetRecambio>>> = ({ signal }) =>
    mantenimientosGetRecambio(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError>;
  };
};

export type MantenimientosGetRecambioQueryResult = NonNullable<Awaited<ReturnType<typeof mantenimientosGetRecambio>>>;
export type MantenimientosGetRecambioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Recambio from Mantenimientos */
export function useMantenimientosGetRecambio<
  TData = Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetRecambioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError>;
} {
  const queryOptions = getMantenimientosGetRecambioQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetRecambio>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof mantenimientosGetRecambio>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Reparador from Mantenimientos
 */
export const mantenimientosGetReparador = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetReparadorParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Reparador>({ url: `/simaveh/Mantenimientos(${id})/Reparador`, method: 'GET', params, signal });
};

export const getMantenimientosGetReparadorQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetReparadorParams>,
) => {
  const queryKey = ['simaveh', 'Mantenimientos(', id, ')', 'Reparador', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof mantenimientosGetReparador>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getMantenimientosGetReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getMantenimientosGetReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetReparador>>> = ({ signal }) =>
    mantenimientosGetReparador(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError>;
  };
};

export type MantenimientosGetReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof mantenimientosGetReparador>>>;
export type MantenimientosGetReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Reparador from Mantenimientos */
export function useMantenimientosGetReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError>;
} {
  const queryOptions = getMantenimientosGetReparadorQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetReparador>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof mantenimientosGetReparador>>,
    TError
  >;

  return query;
}

/**
 * @summary Get ServicioReparador from Mantenimientos
 */
export const mantenimientosGetServicioReparador = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetServicioReparadorParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ServicioReparador>({
    url: `/simaveh/Mantenimientos(${id})/ServicioReparador`,
    method: 'GET',
    params,
    signal,
  });
};

export const getMantenimientosGetServicioReparadorQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetServicioReparadorParams>,
) => {
  const queryKey = ['simaveh', 'Mantenimientos(', id, ')', 'ServicioReparador', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getMantenimientosGetServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetServicioReparadorParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getMantenimientosGetServicioReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>> = ({ signal }) =>
    mantenimientosGetServicioReparador(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError>;
  };
};

export type MantenimientosGetServicioReparadorQueryResult = NonNullable<
  Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>
>;
export type MantenimientosGetServicioReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get ServicioReparador from Mantenimientos */
export function useMantenimientosGetServicioReparador<
  TData = Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MantenimientosGetServicioReparadorParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError>;
} {
  const queryOptions = getMantenimientosGetServicioReparadorQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof mantenimientosGetServicioReparador>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Mantenimiento.
 */
export const mantenimientosUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'MonedaMontoRecambio' | 'Recambio' | 'Reparador' | 'ServicioReparador'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Mantenimientos(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getMantenimientosUpdateRefMutationKey = () => ['mantenimientosUpdateRef'] as const;

export const getMantenimientosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
    TError,
    MantenimientosUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
  TError,
  MantenimientosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getMantenimientosUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
    MantenimientosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return mantenimientosUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type MantenimientosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof mantenimientosUpdateRef>>>;
export type MantenimientosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type MantenimientosUpdateRefMutationError = ErrorType<void>;
export type MantenimientosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'MonedaMontoRecambio' | 'Recambio' | 'Reparador' | 'ServicioReparador';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Mantenimiento. */
export const useMantenimientosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
      TError,
      MantenimientosUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof mantenimientosUpdateRef>>,
  TError,
  MantenimientosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getMantenimientosUpdateRefMutationOptions(options), queryClient);
};
