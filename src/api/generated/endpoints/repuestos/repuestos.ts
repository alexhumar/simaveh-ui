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
  GetRepuestoParams,
  KitCollectionResponseResponse,
  ListRepuestoParams,
  Marca,
  ModeloVehiculoCollectionResponseResponse,
  PeriodicidadMantenimientoCollectionResponseResponse,
  ReferenceCreate,
  ReferenceUpdate,
  Repuesto,
  RepuestoCollectionResponseResponse,
  RepuestosGetMarcaParams,
  RepuestosGetTargetMantenimientoParams,
  RepuestosListKitsParams,
  RepuestosListPeriodicidadesMantenimientoParams,
  RepuestosListRecomendacionesModeloVehiculoParams,
  TargetMantenimiento,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Repuestos
 */
export const listRepuesto = (params?: MaybeRefOrGetter<ListRepuestoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<RepuestoCollectionResponseResponse>({ url: `/simaveh/Repuestos`, method: 'GET', params, signal });
};

export const getListRepuestoQueryKey = (params?: MaybeRefOrGetter<ListRepuestoParams>) => {
  const queryKey = ['simaveh', 'Repuestos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listRepuesto>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListRepuestoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListRepuestoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listRepuesto>>> = ({ signal }) => listRepuesto(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listRepuesto>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listRepuesto>>, TError> };
};

export type ListRepuestoQueryResult = NonNullable<Awaited<ReturnType<typeof listRepuesto>>>;
export type ListRepuestoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Repuestos */
export function useListRepuesto<
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListRepuestoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listRepuesto>>, TError>;
} {
  const queryOptions = getListRepuestoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listRepuesto>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listRepuesto>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Repuestos
 */
export const createRepuesto = (repuesto: MaybeRefOrGetter<Repuesto>, signal?: AbortSignal) => {
  repuesto = toValue(repuesto);

  return httpClient<Repuesto>({
    url: `/simaveh/Repuestos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: repuesto,
    signal,
  });
};

export const getCreateRepuestoMutationKey = () => ['createRepuesto'] as const;

export const getCreateRepuestoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createRepuesto>>,
    TError,
    CreateRepuestoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createRepuesto>>,
  TError,
  CreateRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateRepuestoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createRepuesto>>, CreateRepuestoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createRepuesto(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof createRepuesto>>>;
export type CreateRepuestoMutationBody = BodyType<Repuesto>;
export type CreateRepuestoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateRepuestoMutationVariables = { data: BodyType<Repuesto> };

/** @summary Add new entity to Repuestos */
export const useCreateRepuesto = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createRepuesto>>,
      TError,
      CreateRepuestoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createRepuesto>>,
  TError,
  CreateRepuestoMutationVariables,
  TContext
> => {
  return useMutation(getCreateRepuestoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Repuestos by key
 */
export const getRepuesto = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetRepuestoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Repuesto>({ url: `/simaveh/Repuestos(${id})`, method: 'GET', params, signal });
};

export const getGetRepuestoQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetRepuestoParams>) => {
  const queryKey = ['simaveh', 'Repuestos(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getRepuesto>>, ErrorType<void | ErrorResponse>>;
};

export const getGetRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetRepuestoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetRepuestoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getRepuesto>>> = ({ signal }) =>
    getRepuesto(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getRepuesto>>, TError>;
  };
};

export type GetRepuestoQueryResult = NonNullable<Awaited<ReturnType<typeof getRepuesto>>>;
export type GetRepuestoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Repuestos by key */
export function useGetRepuesto<
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetRepuestoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getRepuesto>>, TError>;
} {
  const queryOptions = getGetRepuestoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getRepuesto>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getRepuesto>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Repuesto existente (todas sus propiedades).
 */
export const replaceRepuesto = (
  id: MaybeRefOrGetter<number>,
  repuesto: MaybeRefOrGetter<Repuesto>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  repuesto = toValue(repuesto);

  return httpClient<void>({
    url: `/simaveh/Repuestos(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: repuesto,
    signal,
  });
};

export const getReplaceRepuestoMutationKey = () => ['replaceRepuesto'] as const;

export const getReplaceRepuestoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceRepuesto>>,
    TError,
    ReplaceRepuestoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceRepuesto>>,
  TError,
  ReplaceRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceRepuestoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceRepuesto>>, ReplaceRepuestoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceRepuesto(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceRepuesto>>>;
export type ReplaceRepuestoMutationBody = BodyType<Repuesto>;
export type ReplaceRepuestoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceRepuestoMutationVariables = { id: number; data: BodyType<Repuesto> };

/** @summary Reemplaza un/a Repuesto existente (todas sus propiedades). */
export const useReplaceRepuesto = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceRepuesto>>,
      TError,
      ReplaceRepuestoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceRepuesto>>,
  TError,
  ReplaceRepuestoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceRepuestoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Repuestos
 */
export const deleteRepuesto = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Repuestos(${id})`, method: 'DELETE', signal });
};

export const getDeleteRepuestoMutationKey = () => ['deleteRepuesto'] as const;

export const getDeleteRepuestoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteRepuesto>>,
    TError,
    DeleteRepuestoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteRepuesto>>,
  TError,
  DeleteRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteRepuestoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteRepuesto>>, DeleteRepuestoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteRepuesto(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteRepuesto>>>;

export type DeleteRepuestoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteRepuestoMutationVariables = { id: number };

/** @summary Delete entity from Repuestos */
export const useDeleteRepuesto = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteRepuesto>>,
      TError,
      DeleteRepuestoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteRepuesto>>,
  TError,
  DeleteRepuestoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteRepuestoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Repuestos
 */
export const updateRepuesto = (
  id: MaybeRefOrGetter<number>,
  repuesto: MaybeRefOrGetter<Repuesto>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  repuesto = toValue(repuesto);

  return httpClient<void>({
    url: `/simaveh/Repuestos(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: repuesto,
    signal,
  });
};

export const getUpdateRepuestoMutationKey = () => ['updateRepuesto'] as const;

export const getUpdateRepuestoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateRepuesto>>,
    TError,
    UpdateRepuestoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateRepuesto>>,
  TError,
  UpdateRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateRepuestoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateRepuesto>>, UpdateRepuestoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateRepuesto(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof updateRepuesto>>>;
export type UpdateRepuestoMutationBody = BodyType<Repuesto>;
export type UpdateRepuestoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateRepuestoMutationVariables = { id: number; data: BodyType<Repuesto> };

/** @summary Update entity in Repuestos */
export const useUpdateRepuesto = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateRepuesto>>,
      TError,
      UpdateRepuestoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateRepuesto>>,
  TError,
  UpdateRepuestoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateRepuestoMutationOptions(options), queryClient);
};
/**
 * @summary Get Kits from Repuestos
 */
export const repuestosListKits = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListKitsParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<KitCollectionResponseResponse>({
    url: `/simaveh/Repuestos(${id})/Kits`,
    method: 'GET',
    params,
    signal,
  });
};

export const getRepuestosListKitsQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListKitsParams>,
) => {
  const queryKey = ['simaveh', 'Repuestos(', id, ')', 'Kits', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof repuestosListKits>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getRepuestosListKitsQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListKitsParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getRepuestosListKitsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListKits>>> = ({ signal }) =>
    repuestosListKits(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListKits>>, TError>;
  };
};

export type RepuestosListKitsQueryResult = NonNullable<Awaited<ReturnType<typeof repuestosListKits>>>;
export type RepuestosListKitsQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Kits from Repuestos */
export function useRepuestosListKits<
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListKitsParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListKits>>, TError>;
} {
  const queryOptions = getRepuestosListKitsQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListKits>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof repuestosListKits>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Marca from Repuestos
 */
export const repuestosGetMarca = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosGetMarcaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Marca>({ url: `/simaveh/Repuestos(${id})/Marca`, method: 'GET', params, signal });
};

export const getRepuestosGetMarcaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosGetMarcaParams>,
) => {
  const queryKey = ['simaveh', 'Repuestos(', id, ')', 'Marca', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof repuestosGetMarca>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getRepuestosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getRepuestosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosGetMarca>>> = ({ signal }) =>
    repuestosGetMarca(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosGetMarca>>, TError>;
  };
};

export type RepuestosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof repuestosGetMarca>>>;
export type RepuestosGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from Repuestos */
export function useRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosGetMarca>>, TError>;
} {
  const queryOptions = getRepuestosGetMarcaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosGetMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof repuestosGetMarca>>,
    TError
  >;

  return query;
}

/**
 * @summary Get PeriodicidadesMantenimiento from Repuestos
 */
export const repuestosListPeriodicidadesMantenimiento = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListPeriodicidadesMantenimientoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<PeriodicidadMantenimientoCollectionResponseResponse>({
    url: `/simaveh/Repuestos(${id})/PeriodicidadesMantenimiento`,
    method: 'GET',
    params,
    signal,
  });
};

export const getRepuestosListPeriodicidadesMantenimientoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListPeriodicidadesMantenimientoParams>,
) => {
  const queryKey = [
    'simaveh',
    'Repuestos(',
    id,
    ')',
    'PeriodicidadesMantenimiento',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getRepuestosListPeriodicidadesMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListPeriodicidadesMantenimientoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getRepuestosListPeriodicidadesMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>> = ({ signal }) =>
    repuestosListPeriodicidadesMantenimiento(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError>;
  };
};

export type RepuestosListPeriodicidadesMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>
>;
export type RepuestosListPeriodicidadesMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get PeriodicidadesMantenimiento from Repuestos */
export function useRepuestosListPeriodicidadesMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListPeriodicidadesMantenimientoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError>;
} {
  const queryOptions = getRepuestosListPeriodicidadesMantenimientoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
    TError
  >;

  return query;
}

/**
 * @summary Get RecomendacionesModeloVehiculo from Repuestos
 */
export const repuestosListRecomendacionesModeloVehiculo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListRecomendacionesModeloVehiculoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ModeloVehiculoCollectionResponseResponse>({
    url: `/simaveh/Repuestos(${id})/RecomendacionesModeloVehiculo`,
    method: 'GET',
    params,
    signal,
  });
};

export const getRepuestosListRecomendacionesModeloVehiculoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListRecomendacionesModeloVehiculoParams>,
) => {
  const queryKey = [
    'simaveh',
    'Repuestos(',
    id,
    ')',
    'RecomendacionesModeloVehiculo',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getRepuestosListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListRecomendacionesModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getRepuestosListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>> = ({ signal }) =>
    repuestosListRecomendacionesModeloVehiculo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError>;
  };
};

export type RepuestosListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>
>;
export type RepuestosListRecomendacionesModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RecomendacionesModeloVehiculo from Repuestos */
export function useRepuestosListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosListRecomendacionesModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError>;
} {
  const queryOptions = getRepuestosListRecomendacionesModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
    TError
  >;

  return query;
}

/**
 * @summary Get TargetMantenimiento from Repuestos
 */
export const repuestosGetTargetMantenimiento = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosGetTargetMantenimientoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TargetMantenimiento>({
    url: `/simaveh/Repuestos(${id})/TargetMantenimiento`,
    method: 'GET',
    params,
    signal,
  });
};

export const getRepuestosGetTargetMantenimientoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosGetTargetMantenimientoParams>,
) => {
  const queryKey = ['simaveh', 'Repuestos(', id, ')', 'TargetMantenimiento', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getRepuestosGetTargetMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosGetTargetMantenimientoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getRepuestosGetTargetMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>> = ({ signal }) =>
    repuestosGetTargetMantenimiento(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError>;
  };
};

export type RepuestosGetTargetMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>
>;
export type RepuestosGetTargetMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get TargetMantenimiento from Repuestos */
export function useRepuestosGetTargetMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<RepuestosGetTargetMantenimientoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError>;
} {
  const queryOptions = getRepuestosGetTargetMantenimientoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Repuesto.
 */
export const repuestosDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/Repuestos(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getRepuestosDeleteRefMutationKey = () => ['repuestosDeleteRef'] as const;

export const getRepuestosDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof repuestosDeleteRef>>,
    TError,
    RepuestosDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof repuestosDeleteRef>>,
  TError,
  RepuestosDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosDeleteRef>>,
    RepuestosDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return repuestosDeleteRef(id, navigationProperty, idRelacionado);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosDeleteRef>>>;

export type RepuestosDeleteRefMutationError = ErrorType<void>;
export type RepuestosDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Repuesto. */
export const useRepuestosDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof repuestosDeleteRef>>,
      TError,
      RepuestosDeleteRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof repuestosDeleteRef>>,
  TError,
  RepuestosDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getRepuestosDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Repuesto.
 */
export const repuestosUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Marca' | 'TargetMantenimiento'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Repuestos(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getRepuestosUpdateRefMutationKey = () => ['repuestosUpdateRef'] as const;

export const getRepuestosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof repuestosUpdateRef>>,
    TError,
    RepuestosUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof repuestosUpdateRef>>,
  TError,
  RepuestosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosUpdateRef>>,
    RepuestosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return repuestosUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosUpdateRef>>>;
export type RepuestosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type RepuestosUpdateRefMutationError = ErrorType<void>;
export type RepuestosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca' | 'TargetMantenimiento';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Repuesto. */
export const useRepuestosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof repuestosUpdateRef>>,
      TError,
      RepuestosUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof repuestosUpdateRef>>,
  TError,
  RepuestosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getRepuestosUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Repuesto.
 */
export const repuestosCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Repuestos(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getRepuestosCreateRefMutationKey = () => ['repuestosCreateRef'] as const;

export const getRepuestosCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof repuestosCreateRef>>,
    TError,
    RepuestosCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof repuestosCreateRef>>,
  TError,
  RepuestosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosCreateRef>>,
    RepuestosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return repuestosCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosCreateRef>>>;
export type RepuestosCreateRefMutationBody = BodyType<ReferenceCreate>;
export type RepuestosCreateRefMutationError = ErrorType<void>;
export type RepuestosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Repuesto. */
export const useRepuestosCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof repuestosCreateRef>>,
      TError,
      RepuestosCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof repuestosCreateRef>>,
  TError,
  RepuestosCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getRepuestosCreateRefMutationOptions(options), queryClient);
};
