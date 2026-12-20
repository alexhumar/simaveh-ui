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
  EntidadReparadora,
  ErrorResponse,
  ErroresValidacion,
  GetServicioReparadorParams,
  ListServicioReparadorParams,
  Mantenimiento,
  MantenimientoCollectionResponseResponse,
  Moneda,
  ReferenceCreate,
  ReferenceUpdate,
  ServicioReparador,
  ServicioReparadorCollectionResponseResponse,
  ServiciosReparadoresGetEntidadReparadoraParams,
  ServiciosReparadoresGetMonedaMontoManoObraParams,
  ServiciosReparadoresGetVehiculoParams,
  ServiciosReparadoresListMantenimientosParams,
  Vehiculo,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from ServiciosReparadores
 */
export const listServicioReparador = (params?: MaybeRefOrGetter<ListServicioReparadorParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<ServicioReparadorCollectionResponseResponse>({
    url: `/simaveh/ServiciosReparadores`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListServicioReparadorQueryKey = (params?: MaybeRefOrGetter<ListServicioReparadorParams>) => {
  const queryKey = ['simaveh', 'ServiciosReparadores', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listServicioReparador>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListServicioReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListServicioReparadorQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listServicioReparador>>> = ({ signal }) =>
    listServicioReparador(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listServicioReparador>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listServicioReparador>>, TError> };
};

export type ListServicioReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof listServicioReparador>>>;
export type ListServicioReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from ServiciosReparadores */
export function useListServicioReparador<
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListServicioReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listServicioReparador>>, TError>;
} {
  const queryOptions = getListServicioReparadorQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listServicioReparador>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listServicioReparador>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to ServiciosReparadores
 */
export const createServicioReparador = (
  servicioReparador: MaybeRefOrGetter<ServicioReparador>,
  signal?: AbortSignal,
) => {
  servicioReparador = toValue(servicioReparador);

  return httpClient<ServicioReparador>({
    url: `/simaveh/ServiciosReparadores`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: servicioReparador,
    signal,
  });
};

export const getCreateServicioReparadorMutationKey = () => ['createServicioReparador'] as const;

export const getCreateServicioReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createServicioReparador>>,
    TError,
    CreateServicioReparadorMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createServicioReparador>>,
  TError,
  CreateServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getCreateServicioReparadorMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createServicioReparador>>,
    CreateServicioReparadorMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createServicioReparador(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof createServicioReparador>>>;
export type CreateServicioReparadorMutationBody = BodyType<ServicioReparador>;
export type CreateServicioReparadorMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateServicioReparadorMutationVariables = { data: BodyType<ServicioReparador> };

/** @summary Add new entity to ServiciosReparadores */
export const useCreateServicioReparador = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createServicioReparador>>,
      TError,
      CreateServicioReparadorMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createServicioReparador>>,
  TError,
  CreateServicioReparadorMutationVariables,
  TContext
> => {
  return useMutation(getCreateServicioReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from ServiciosReparadores by key
 */
export const getServicioReparador = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetServicioReparadorParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ServicioReparador>({ url: `/simaveh/ServiciosReparadores(${id})`, method: 'GET', params, signal });
};

export const getGetServicioReparadorQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetServicioReparadorParams>,
) => {
  const queryKey = ['simaveh', 'ServiciosReparadores(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getServicioReparador>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetServicioReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetServicioReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getServicioReparador>>> = ({ signal }) =>
    getServicioReparador(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getServicioReparador>>, TError>;
  };
};

export type GetServicioReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof getServicioReparador>>>;
export type GetServicioReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from ServiciosReparadores by key */
export function useGetServicioReparador<
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetServicioReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getServicioReparador>>, TError>;
} {
  const queryOptions = getGetServicioReparadorQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getServicioReparador>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getServicioReparador>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a ServicioReparador existente (todas sus propiedades).
 */
export const replaceServicioReparador = (
  id: MaybeRefOrGetter<number>,
  servicioReparador: MaybeRefOrGetter<ServicioReparador>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  servicioReparador = toValue(servicioReparador);

  return httpClient<void>({
    url: `/simaveh/ServiciosReparadores(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: servicioReparador,
    signal,
  });
};

export const getReplaceServicioReparadorMutationKey = () => ['replaceServicioReparador'] as const;

export const getReplaceServicioReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceServicioReparador>>,
    TError,
    ReplaceServicioReparadorMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceServicioReparador>>,
  TError,
  ReplaceServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceServicioReparadorMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceServicioReparador>>,
    ReplaceServicioReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceServicioReparador(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof replaceServicioReparador>>>;
export type ReplaceServicioReparadorMutationBody = BodyType<ServicioReparador>;
export type ReplaceServicioReparadorMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceServicioReparadorMutationVariables = { id: number; data: BodyType<ServicioReparador> };

/** @summary Reemplaza un/a ServicioReparador existente (todas sus propiedades). */
export const useReplaceServicioReparador = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceServicioReparador>>,
      TError,
      ReplaceServicioReparadorMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceServicioReparador>>,
  TError,
  ReplaceServicioReparadorMutationVariables,
  TContext
> => {
  return useMutation(getReplaceServicioReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from ServiciosReparadores
 */
export const deleteServicioReparador = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/ServiciosReparadores(${id})`, method: 'DELETE', signal });
};

export const getDeleteServicioReparadorMutationKey = () => ['deleteServicioReparador'] as const;

export const getDeleteServicioReparadorMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteServicioReparador>>,
    TError,
    DeleteServicioReparadorMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteServicioReparador>>,
  TError,
  DeleteServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteServicioReparadorMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteServicioReparador>>,
    DeleteServicioReparadorMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteServicioReparador(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof deleteServicioReparador>>>;

export type DeleteServicioReparadorMutationError = ErrorType<void | ErrorResponse>;
export type DeleteServicioReparadorMutationVariables = { id: number };

/** @summary Delete entity from ServiciosReparadores */
export const useDeleteServicioReparador = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteServicioReparador>>,
      TError,
      DeleteServicioReparadorMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteServicioReparador>>,
  TError,
  DeleteServicioReparadorMutationVariables,
  TContext
> => {
  return useMutation(getDeleteServicioReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in ServiciosReparadores
 */
export const updateServicioReparador = (
  id: MaybeRefOrGetter<number>,
  servicioReparador: MaybeRefOrGetter<ServicioReparador>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  servicioReparador = toValue(servicioReparador);

  return httpClient<void>({
    url: `/simaveh/ServiciosReparadores(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: servicioReparador,
    signal,
  });
};

export const getUpdateServicioReparadorMutationKey = () => ['updateServicioReparador'] as const;

export const getUpdateServicioReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateServicioReparador>>,
    TError,
    UpdateServicioReparadorMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateServicioReparador>>,
  TError,
  UpdateServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateServicioReparadorMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateServicioReparador>>,
    UpdateServicioReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateServicioReparador(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof updateServicioReparador>>>;
export type UpdateServicioReparadorMutationBody = BodyType<ServicioReparador>;
export type UpdateServicioReparadorMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateServicioReparadorMutationVariables = { id: number; data: BodyType<ServicioReparador> };

/** @summary Update entity in ServiciosReparadores */
export const useUpdateServicioReparador = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateServicioReparador>>,
      TError,
      UpdateServicioReparadorMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateServicioReparador>>,
  TError,
  UpdateServicioReparadorMutationVariables,
  TContext
> => {
  return useMutation(getUpdateServicioReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Get EntidadReparadora from ServiciosReparadores
 */
export const serviciosReparadoresGetEntidadReparadora = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetEntidadReparadoraParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<EntidadReparadora>({
    url: `/simaveh/ServiciosReparadores(${id})/EntidadReparadora`,
    method: 'GET',
    params,
    signal,
  });
};

export const getServiciosReparadoresGetEntidadReparadoraQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetEntidadReparadoraParams>,
) => {
  const queryKey = [
    'simaveh',
    'ServiciosReparadores(',
    id,
    ')',
    'EntidadReparadora',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getServiciosReparadoresGetEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetEntidadReparadoraParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getServiciosReparadoresGetEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>> = ({ signal }) =>
    serviciosReparadoresGetEntidadReparadora(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError>;
  };
};

export type ServiciosReparadoresGetEntidadReparadoraQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>
>;
export type ServiciosReparadoresGetEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get EntidadReparadora from ServiciosReparadores */
export function useServiciosReparadoresGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetEntidadReparadoraParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError>;
} {
  const queryOptions = getServiciosReparadoresGetEntidadReparadoraQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Mantenimientos from ServiciosReparadores
 */
export const serviciosReparadoresListMantenimientos = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresListMantenimientosParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<MantenimientoCollectionResponseResponse>({
    url: `/simaveh/ServiciosReparadores(${id})/Mantenimientos`,
    method: 'GET',
    params,
    signal,
  });
};

export const getServiciosReparadoresListMantenimientosQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresListMantenimientosParams>,
) => {
  const queryKey = [
    'simaveh',
    'ServiciosReparadores(',
    id,
    ')',
    'Mantenimientos',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getServiciosReparadoresListMantenimientosQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresListMantenimientosParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getServiciosReparadoresListMantenimientosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>> = ({ signal }) =>
    serviciosReparadoresListMantenimientos(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError>;
  };
};

export type ServiciosReparadoresListMantenimientosQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>
>;
export type ServiciosReparadoresListMantenimientosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Mantenimientos from ServiciosReparadores */
export function useServiciosReparadoresListMantenimientos<
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresListMantenimientosParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError>;
} {
  const queryOptions = getServiciosReparadoresListMantenimientosQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
    TError
  >;

  return query;
}

/**
 * @summary Crea un elemento de Mantenimientos ya vinculado a este/a ServicioReparador.
 */
export const serviciosReparadoresCreateMantenimientos = (
  id: MaybeRefOrGetter<number>,
  mantenimiento: MaybeRefOrGetter<Mantenimiento>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  mantenimiento = toValue(mantenimiento);

  return httpClient<Mantenimiento>({
    url: `/simaveh/ServiciosReparadores(${id})/Mantenimientos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: mantenimiento,
    signal,
  });
};

export const getServiciosReparadoresCreateMantenimientosMutationKey = () =>
  ['serviciosReparadoresCreateMantenimientos'] as const;

export const getServiciosReparadoresCreateMantenimientosMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
    TError,
    ServiciosReparadoresCreateMantenimientosMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
  TError,
  ServiciosReparadoresCreateMantenimientosMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresCreateMantenimientosMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
    ServiciosReparadoresCreateMantenimientosMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return serviciosReparadoresCreateMantenimientos(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresCreateMantenimientosMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>
>;
export type ServiciosReparadoresCreateMantenimientosMutationBody = BodyType<Mantenimiento>;
export type ServiciosReparadoresCreateMantenimientosMutationError = ErrorType<ErroresValidacion | void>;
export type ServiciosReparadoresCreateMantenimientosMutationVariables = { id: number; data: BodyType<Mantenimiento> };

/** @summary Crea un elemento de Mantenimientos ya vinculado a este/a ServicioReparador. */
export const useServiciosReparadoresCreateMantenimientos = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
      TError,
      ServiciosReparadoresCreateMantenimientosMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
  TError,
  ServiciosReparadoresCreateMantenimientosMutationVariables,
  TContext
> => {
  return useMutation(getServiciosReparadoresCreateMantenimientosMutationOptions(options), queryClient);
};
/**
 * @summary Get MonedaMontoManoObra from ServiciosReparadores
 */
export const serviciosReparadoresGetMonedaMontoManoObra = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetMonedaMontoManoObraParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Moneda>({
    url: `/simaveh/ServiciosReparadores(${id})/MonedaMontoManoObra`,
    method: 'GET',
    params,
    signal,
  });
};

export const getServiciosReparadoresGetMonedaMontoManoObraQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetMonedaMontoManoObraParams>,
) => {
  const queryKey = [
    'simaveh',
    'ServiciosReparadores(',
    id,
    ')',
    'MonedaMontoManoObra',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getServiciosReparadoresGetMonedaMontoManoObraQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetMonedaMontoManoObraParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getServiciosReparadoresGetMonedaMontoManoObraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>> = ({ signal }) =>
    serviciosReparadoresGetMonedaMontoManoObra(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError>;
  };
};

export type ServiciosReparadoresGetMonedaMontoManoObraQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>
>;
export type ServiciosReparadoresGetMonedaMontoManoObraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get MonedaMontoManoObra from ServiciosReparadores */
export function useServiciosReparadoresGetMonedaMontoManoObra<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetMonedaMontoManoObraParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError>;
} {
  const queryOptions = getServiciosReparadoresGetMonedaMontoManoObraQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Vehiculo from ServiciosReparadores
 */
export const serviciosReparadoresGetVehiculo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetVehiculoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Vehiculo>({ url: `/simaveh/ServiciosReparadores(${id})/Vehiculo`, method: 'GET', params, signal });
};

export const getServiciosReparadoresGetVehiculoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetVehiculoParams>,
) => {
  const queryKey = ['simaveh', 'ServiciosReparadores(', id, ')', 'Vehiculo', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getServiciosReparadoresGetVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetVehiculoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getServiciosReparadoresGetVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>> = ({ signal }) =>
    serviciosReparadoresGetVehiculo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError>;
  };
};

export type ServiciosReparadoresGetVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>
>;
export type ServiciosReparadoresGetVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Vehiculo from ServiciosReparadores */
export function useServiciosReparadoresGetVehiculo<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ServiciosReparadoresGetVehiculoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError>;
} {
  const queryOptions = getServiciosReparadoresGetVehiculoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de ServicioReparador.
 */
export const serviciosReparadoresUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'EntidadReparadora' | 'MonedaMontoManoObra' | 'Vehiculo'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/ServiciosReparadores(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getServiciosReparadoresUpdateRefMutationKey = () => ['serviciosReparadoresUpdateRef'] as const;

export const getServiciosReparadoresUpdateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
    TError,
    ServiciosReparadoresUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
  TError,
  ServiciosReparadoresUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
    ServiciosReparadoresUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return serviciosReparadoresUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>
>;
export type ServiciosReparadoresUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type ServiciosReparadoresUpdateRefMutationError = ErrorType<void>;
export type ServiciosReparadoresUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'EntidadReparadora' | 'MonedaMontoManoObra' | 'Vehiculo';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de ServicioReparador. */
export const useServiciosReparadoresUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
      TError,
      ServiciosReparadoresUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
  TError,
  ServiciosReparadoresUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getServiciosReparadoresUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de ServicioReparador.
 */
export const serviciosReparadoresCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Mantenimientos'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/ServiciosReparadores(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getServiciosReparadoresCreateRefMutationKey = () => ['serviciosReparadoresCreateRef'] as const;

export const getServiciosReparadoresCreateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
    TError,
    ServiciosReparadoresCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
  TError,
  ServiciosReparadoresCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
    ServiciosReparadoresCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return serviciosReparadoresCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>
>;
export type ServiciosReparadoresCreateRefMutationBody = BodyType<ReferenceCreate>;
export type ServiciosReparadoresCreateRefMutationError = ErrorType<void>;
export type ServiciosReparadoresCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Mantenimientos';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de ServicioReparador. */
export const useServiciosReparadoresCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
      TError,
      ServiciosReparadoresCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
  TError,
  ServiciosReparadoresCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getServiciosReparadoresCreateRefMutationOptions(options), queryClient);
};
