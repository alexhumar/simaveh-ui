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
  GetPeriodicidadMantenimientoParams,
  ListPeriodicidadMantenimientoParams,
  ModeloVehiculo,
  PeriodicidadMantenimiento,
  PeriodicidadMantenimientoCollectionResponseResponse,
  PeriodicidadesMantenimientoGetModeloVehiculoParams,
  PeriodicidadesMantenimientoGetRepuestoParams,
  ReferenceUpdate,
  Repuesto,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from PeriodicidadesMantenimiento
 */
export const listPeriodicidadMantenimiento = (
  params?: MaybeRefOrGetter<ListPeriodicidadMantenimientoParams>,
  signal?: AbortSignal,
) => {
  params = toValue(params);

  return httpClient<PeriodicidadMantenimientoCollectionResponseResponse>({
    url: `/simaveh/PeriodicidadesMantenimiento`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListPeriodicidadMantenimientoQueryKey = (
  params?: MaybeRefOrGetter<ListPeriodicidadMantenimientoParams>,
) => {
  const queryKey = ['simaveh', 'PeriodicidadesMantenimiento', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListPeriodicidadMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListPeriodicidadMantenimientoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListPeriodicidadMantenimientoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>> = ({ signal }) =>
    listPeriodicidadMantenimiento(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError> };
};

export type ListPeriodicidadMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>
>;
export type ListPeriodicidadMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from PeriodicidadesMantenimiento */
export function useListPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListPeriodicidadMantenimientoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError>;
} {
  const queryOptions = getListPeriodicidadMantenimientoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listPeriodicidadMantenimiento>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to PeriodicidadesMantenimiento
 */
export const createPeriodicidadMantenimiento = (
  periodicidadMantenimiento: MaybeRefOrGetter<PeriodicidadMantenimiento>,
  signal?: AbortSignal,
) => {
  periodicidadMantenimiento = toValue(periodicidadMantenimiento);

  return httpClient<PeriodicidadMantenimiento>({
    url: `/simaveh/PeriodicidadesMantenimiento`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: periodicidadMantenimiento,
    signal,
  });
};

export const getCreatePeriodicidadMantenimientoMutationKey = () => ['createPeriodicidadMantenimiento'] as const;

export const getCreatePeriodicidadMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
    TError,
    CreatePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
  TError,
  CreatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getCreatePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
    CreatePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createPeriodicidadMantenimiento(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>
>;
export type CreatePeriodicidadMantenimientoMutationBody = BodyType<PeriodicidadMantenimiento>;
export type CreatePeriodicidadMantenimientoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePeriodicidadMantenimientoMutationVariables = { data: BodyType<PeriodicidadMantenimiento> };

/** @summary Add new entity to PeriodicidadesMantenimiento */
export const useCreatePeriodicidadMantenimiento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
      TError,
      CreatePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createPeriodicidadMantenimiento>>,
  TError,
  CreatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getCreatePeriodicidadMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from PeriodicidadesMantenimiento by key
 */
export const getPeriodicidadMantenimiento = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPeriodicidadMantenimientoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<PeriodicidadMantenimiento>({
    url: `/simaveh/PeriodicidadesMantenimiento(${id})`,
    method: 'GET',
    params,
    signal,
  });
};

export const getGetPeriodicidadMantenimientoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPeriodicidadMantenimientoParams>,
) => {
  const queryKey = ['simaveh', 'PeriodicidadesMantenimiento(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetPeriodicidadMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPeriodicidadMantenimientoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetPeriodicidadMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>> = ({ signal }) =>
    getPeriodicidadMantenimiento(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError>;
  };
};

export type GetPeriodicidadMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>
>;
export type GetPeriodicidadMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from PeriodicidadesMantenimiento by key */
export function useGetPeriodicidadMantenimiento<
  TData = Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPeriodicidadMantenimientoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError>;
} {
  const queryOptions = getGetPeriodicidadMantenimientoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getPeriodicidadMantenimiento>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a PeriodicidadMantenimiento existente (todas sus propiedades).
 */
export const replacePeriodicidadMantenimiento = (
  id: MaybeRefOrGetter<number>,
  periodicidadMantenimiento: MaybeRefOrGetter<PeriodicidadMantenimiento>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  periodicidadMantenimiento = toValue(periodicidadMantenimiento);

  return httpClient<void>({
    url: `/simaveh/PeriodicidadesMantenimiento(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: periodicidadMantenimiento,
    signal,
  });
};

export const getReplacePeriodicidadMantenimientoMutationKey = () => ['replacePeriodicidadMantenimiento'] as const;

export const getReplacePeriodicidadMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
    TError,
    ReplacePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
  TError,
  ReplacePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
    ReplacePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replacePeriodicidadMantenimiento(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>
>;
export type ReplacePeriodicidadMantenimientoMutationBody = BodyType<PeriodicidadMantenimiento>;
export type ReplacePeriodicidadMantenimientoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePeriodicidadMantenimientoMutationVariables = {
  id: number;
  data: BodyType<PeriodicidadMantenimiento>;
};

/** @summary Reemplaza un/a PeriodicidadMantenimiento existente (todas sus propiedades). */
export const useReplacePeriodicidadMantenimiento = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
      TError,
      ReplacePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replacePeriodicidadMantenimiento>>,
  TError,
  ReplacePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getReplacePeriodicidadMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from PeriodicidadesMantenimiento
 */
export const deletePeriodicidadMantenimiento = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/PeriodicidadesMantenimiento(${id})`, method: 'DELETE', signal });
};

export const getDeletePeriodicidadMantenimientoMutationKey = () => ['deletePeriodicidadMantenimiento'] as const;

export const getDeletePeriodicidadMantenimientoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
    TError,
    DeletePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
  TError,
  DeletePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getDeletePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
    DeletePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deletePeriodicidadMantenimiento(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>
>;

export type DeletePeriodicidadMantenimientoMutationError = ErrorType<void | ErrorResponse>;
export type DeletePeriodicidadMantenimientoMutationVariables = { id: number };

/** @summary Delete entity from PeriodicidadesMantenimiento */
export const useDeletePeriodicidadMantenimiento = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
      TError,
      DeletePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deletePeriodicidadMantenimiento>>,
  TError,
  DeletePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getDeletePeriodicidadMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in PeriodicidadesMantenimiento
 */
export const updatePeriodicidadMantenimiento = (
  id: MaybeRefOrGetter<number>,
  periodicidadMantenimiento: MaybeRefOrGetter<PeriodicidadMantenimiento>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  periodicidadMantenimiento = toValue(periodicidadMantenimiento);

  return httpClient<void>({
    url: `/simaveh/PeriodicidadesMantenimiento(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: periodicidadMantenimiento,
    signal,
  });
};

export const getUpdatePeriodicidadMantenimientoMutationKey = () => ['updatePeriodicidadMantenimiento'] as const;

export const getUpdatePeriodicidadMantenimientoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
    TError,
    UpdatePeriodicidadMantenimientoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
  TError,
  UpdatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdatePeriodicidadMantenimientoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
    UpdatePeriodicidadMantenimientoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updatePeriodicidadMantenimiento(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePeriodicidadMantenimientoMutationResult = NonNullable<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>
>;
export type UpdatePeriodicidadMantenimientoMutationBody = BodyType<PeriodicidadMantenimiento>;
export type UpdatePeriodicidadMantenimientoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePeriodicidadMantenimientoMutationVariables = {
  id: number;
  data: BodyType<PeriodicidadMantenimiento>;
};

/** @summary Update entity in PeriodicidadesMantenimiento */
export const useUpdatePeriodicidadMantenimiento = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
      TError,
      UpdatePeriodicidadMantenimientoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updatePeriodicidadMantenimiento>>,
  TError,
  UpdatePeriodicidadMantenimientoMutationVariables,
  TContext
> => {
  return useMutation(getUpdatePeriodicidadMantenimientoMutationOptions(options), queryClient);
};
/**
 * @summary Get ModeloVehiculo from PeriodicidadesMantenimiento
 */
export const periodicidadesMantenimientoGetModeloVehiculo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PeriodicidadesMantenimientoGetModeloVehiculoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ModeloVehiculo>({
    url: `/simaveh/PeriodicidadesMantenimiento(${id})/ModeloVehiculo`,
    method: 'GET',
    params,
    signal,
  });
};

export const getPeriodicidadesMantenimientoGetModeloVehiculoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PeriodicidadesMantenimientoGetModeloVehiculoParams>,
) => {
  const queryKey = [
    'simaveh',
    'PeriodicidadesMantenimiento(',
    id,
    ')',
    'ModeloVehiculo',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getPeriodicidadesMantenimientoGetModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PeriodicidadesMantenimientoGetModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getPeriodicidadesMantenimientoGetModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>> = ({
    signal,
  }) => periodicidadesMantenimientoGetModeloVehiculo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError>;
  };
};

export type PeriodicidadesMantenimientoGetModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>
>;
export type PeriodicidadesMantenimientoGetModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get ModeloVehiculo from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetModeloVehiculo<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PeriodicidadesMantenimientoGetModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError>;
} {
  const queryOptions = getPeriodicidadesMantenimientoGetModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof periodicidadesMantenimientoGetModeloVehiculo>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Repuesto from PeriodicidadesMantenimiento
 */
export const periodicidadesMantenimientoGetRepuesto = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PeriodicidadesMantenimientoGetRepuestoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Repuesto>({
    url: `/simaveh/PeriodicidadesMantenimiento(${id})/Repuesto`,
    method: 'GET',
    params,
    signal,
  });
};

export const getPeriodicidadesMantenimientoGetRepuestoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PeriodicidadesMantenimientoGetRepuestoParams>,
) => {
  const queryKey = [
    'simaveh',
    'PeriodicidadesMantenimiento(',
    id,
    ')',
    'Repuesto',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getPeriodicidadesMantenimientoGetRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PeriodicidadesMantenimientoGetRepuestoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getPeriodicidadesMantenimientoGetRepuestoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>> = ({ signal }) =>
    periodicidadesMantenimientoGetRepuesto(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError>;
  };
};

export type PeriodicidadesMantenimientoGetRepuestoQueryResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>
>;
export type PeriodicidadesMantenimientoGetRepuestoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Repuesto from PeriodicidadesMantenimiento */
export function usePeriodicidadesMantenimientoGetRepuesto<
  TData = Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PeriodicidadesMantenimientoGetRepuestoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError>;
} {
  const queryOptions = getPeriodicidadesMantenimientoGetRepuestoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof periodicidadesMantenimientoGetRepuesto>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de PeriodicidadMantenimiento.
 */
export const periodicidadesMantenimientoUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'ModeloVehiculo' | 'Repuesto'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/PeriodicidadesMantenimiento(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getPeriodicidadesMantenimientoUpdateRefMutationKey = () =>
  ['periodicidadesMantenimientoUpdateRef'] as const;

export const getPeriodicidadesMantenimientoUpdateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
    TError,
    PeriodicidadesMantenimientoUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
  TError,
  PeriodicidadesMantenimientoUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPeriodicidadesMantenimientoUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
    PeriodicidadesMantenimientoUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return periodicidadesMantenimientoUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PeriodicidadesMantenimientoUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>
>;
export type PeriodicidadesMantenimientoUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type PeriodicidadesMantenimientoUpdateRefMutationError = ErrorType<void>;
export type PeriodicidadesMantenimientoUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'ModeloVehiculo' | 'Repuesto';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de PeriodicidadMantenimiento. */
export const usePeriodicidadesMantenimientoUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
      TError,
      PeriodicidadesMantenimientoUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof periodicidadesMantenimientoUpdateRef>>,
  TError,
  PeriodicidadesMantenimientoUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getPeriodicidadesMantenimientoUpdateRefMutationOptions(options), queryClient);
};
