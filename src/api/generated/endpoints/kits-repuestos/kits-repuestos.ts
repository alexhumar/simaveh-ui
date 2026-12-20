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
  GetKitParams,
  Kit,
  KitCollectionResponseResponse,
  KitsRepuestosGetMarcaParams,
  KitsRepuestosListRepuestosParams,
  ListKitParams,
  Marca,
  ReferenceCreate,
  ReferenceUpdate,
  RepuestoCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from KitsRepuestos
 */
export const listKit = (params?: MaybeRefOrGetter<ListKitParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<KitCollectionResponseResponse>({ url: `/simaveh/KitsRepuestos`, method: 'GET', params, signal });
};

export const getListKitQueryKey = (params?: MaybeRefOrGetter<ListKitParams>) => {
  const queryKey = ['simaveh', 'KitsRepuestos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listKit>>, ErrorType<void | ErrorResponse>>;
};

export const getListKitQueryOptions = <
  TData = Awaited<ReturnType<typeof listKit>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListKitParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListKitQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listKit>>> = ({ signal }) => listKit(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listKit>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listKit>>, TError> };
};

export type ListKitQueryResult = NonNullable<Awaited<ReturnType<typeof listKit>>>;
export type ListKitQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from KitsRepuestos */
export function useListKit<TData = Awaited<ReturnType<typeof listKit>>, TError = ErrorType<void | ErrorResponse>>(
  params?: MaybeRefOrGetter<ListKitParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listKit>>, TError> } {
  const queryOptions = getListKitQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listKit>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listKit>>, TError> };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listKit>>, TError>;

  return query;
}

/**
 * @summary Add new entity to KitsRepuestos
 */
export const createKit = (kit: MaybeRefOrGetter<Kit>, signal?: AbortSignal) => {
  kit = toValue(kit);

  return httpClient<Kit>({
    url: `/simaveh/KitsRepuestos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: kit,
    signal,
  });
};

export const getCreateKitMutationKey = () => ['createKit'] as const;

export const getCreateKitMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext>;
}): UseMutationOptions<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext> => {
  const mutationKey = getCreateKitMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createKit>>, CreateKitMutationVariables> = (props) => {
    const { data } = props ?? {};

    return createKit(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateKitMutationResult = NonNullable<Awaited<ReturnType<typeof createKit>>>;
export type CreateKitMutationBody = BodyType<Kit>;
export type CreateKitMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateKitMutationVariables = { data: BodyType<Kit> };

/** @summary Add new entity to KitsRepuestos */
export const useCreateKit = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext>;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof createKit>>, TError, CreateKitMutationVariables, TContext> => {
  return useMutation(getCreateKitMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from KitsRepuestos by key
 */
export const getKit = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetKitParams>, signal?: AbortSignal) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Kit>({ url: `/simaveh/KitsRepuestos(${id})`, method: 'GET', params, signal });
};

export const getGetKitQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetKitParams>) => {
  const queryKey = ['simaveh', 'KitsRepuestos(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getKit>>, ErrorType<void | ErrorResponse>>;
};

export const getGetKitQueryOptions = <
  TData = Awaited<ReturnType<typeof getKit>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetKitParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetKitQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getKit>>> = ({ signal }) => getKit(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getKit>>, TError>;
  };
};

export type GetKitQueryResult = NonNullable<Awaited<ReturnType<typeof getKit>>>;
export type GetKitQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from KitsRepuestos by key */
export function useGetKit<TData = Awaited<ReturnType<typeof getKit>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetKitParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getKit>>, TError> } {
  const queryOptions = getGetKitQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getKit>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getKit>>, TError> };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getKit>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Kit existente (todas sus propiedades).
 */
export const replaceKit = (id: MaybeRefOrGetter<number>, kit: MaybeRefOrGetter<Kit>, signal?: AbortSignal) => {
  id = toValue(id);
  kit = toValue(kit);

  return httpClient<void>({
    url: `/simaveh/KitsRepuestos(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: kit,
    signal,
  });
};

export const getReplaceKitMutationKey = () => ['replaceKit'] as const;

export const getReplaceKitMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof replaceKit>>, TError, ReplaceKitMutationVariables, TContext>;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceKit>>, TError, ReplaceKitMutationVariables, TContext> => {
  const mutationKey = getReplaceKitMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceKit>>, ReplaceKitMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return replaceKit(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceKitMutationResult = NonNullable<Awaited<ReturnType<typeof replaceKit>>>;
export type ReplaceKitMutationBody = BodyType<Kit>;
export type ReplaceKitMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceKitMutationVariables = { id: number; data: BodyType<Kit> };

/** @summary Reemplaza un/a Kit existente (todas sus propiedades). */
export const useReplaceKit = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceKit>>,
      TError,
      ReplaceKitMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof replaceKit>>, TError, ReplaceKitMutationVariables, TContext> => {
  return useMutation(getReplaceKitMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from KitsRepuestos
 */
export const deleteKit = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/KitsRepuestos(${id})`, method: 'DELETE', signal });
};

export const getDeleteKitMutationKey = () => ['deleteKit'] as const;

export const getDeleteKitMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext>;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext> => {
  const mutationKey = getDeleteKitMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteKit>>, DeleteKitMutationVariables> = (props) => {
    const { id } = props ?? {};

    return deleteKit(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteKitMutationResult = NonNullable<Awaited<ReturnType<typeof deleteKit>>>;

export type DeleteKitMutationError = ErrorType<void | ErrorResponse>;
export type DeleteKitMutationVariables = { id: number };

/** @summary Delete entity from KitsRepuestos */
export const useDeleteKit = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext>;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof deleteKit>>, TError, DeleteKitMutationVariables, TContext> => {
  return useMutation(getDeleteKitMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in KitsRepuestos
 */
export const updateKit = (id: MaybeRefOrGetter<number>, kit: MaybeRefOrGetter<Kit>, signal?: AbortSignal) => {
  id = toValue(id);
  kit = toValue(kit);

  return httpClient<void>({
    url: `/simaveh/KitsRepuestos(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: kit,
    signal,
  });
};

export const getUpdateKitMutationKey = () => ['updateKit'] as const;

export const getUpdateKitMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext>;
}): UseMutationOptions<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext> => {
  const mutationKey = getUpdateKitMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateKit>>, UpdateKitMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return updateKit(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateKitMutationResult = NonNullable<Awaited<ReturnType<typeof updateKit>>>;
export type UpdateKitMutationBody = BodyType<Kit>;
export type UpdateKitMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateKitMutationVariables = { id: number; data: BodyType<Kit> };

/** @summary Update entity in KitsRepuestos */
export const useUpdateKit = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext>;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof updateKit>>, TError, UpdateKitMutationVariables, TContext> => {
  return useMutation(getUpdateKitMutationOptions(options), queryClient);
};
/**
 * @summary Get Marca from KitsRepuestos
 */
export const kitsRepuestosGetMarca = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<KitsRepuestosGetMarcaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Marca>({ url: `/simaveh/KitsRepuestos(${id})/Marca`, method: 'GET', params, signal });
};

export const getKitsRepuestosGetMarcaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<KitsRepuestosGetMarcaParams>,
) => {
  const queryKey = ['simaveh', 'KitsRepuestos(', id, ')', 'Marca', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getKitsRepuestosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<KitsRepuestosGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getKitsRepuestosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>> = ({ signal }) =>
    kitsRepuestosGetMarca(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError>;
  };
};

export type KitsRepuestosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>>;
export type KitsRepuestosGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from KitsRepuestos */
export function useKitsRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<KitsRepuestosGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError>;
} {
  const queryOptions = getKitsRepuestosGetMarcaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof kitsRepuestosGetMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof kitsRepuestosGetMarca>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Repuestos from KitsRepuestos
 */
export const kitsRepuestosListRepuestos = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<KitsRepuestosListRepuestosParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<RepuestoCollectionResponseResponse>({
    url: `/simaveh/KitsRepuestos(${id})/Repuestos`,
    method: 'GET',
    params,
    signal,
  });
};

export const getKitsRepuestosListRepuestosQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<KitsRepuestosListRepuestosParams>,
) => {
  const queryKey = ['simaveh', 'KitsRepuestos(', id, ')', 'Repuestos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getKitsRepuestosListRepuestosQueryOptions = <
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<KitsRepuestosListRepuestosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getKitsRepuestosListRepuestosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>> = ({ signal }) =>
    kitsRepuestosListRepuestos(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError>;
  };
};

export type KitsRepuestosListRepuestosQueryResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>>;
export type KitsRepuestosListRepuestosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Repuestos from KitsRepuestos */
export function useKitsRepuestosListRepuestos<
  TData = Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<KitsRepuestosListRepuestosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError>;
} {
  const queryOptions = getKitsRepuestosListRepuestosQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof kitsRepuestosListRepuestos>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Kit.
 */
export const kitsRepuestosDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Repuestos'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getKitsRepuestosDeleteRefMutationKey = () => ['kitsRepuestosDeleteRef'] as const;

export const getKitsRepuestosDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
    TError,
    KitsRepuestosDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
  TError,
  KitsRepuestosDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
    KitsRepuestosDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return kitsRepuestosDeleteRef(id, navigationProperty, idRelacionado);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>>;

export type KitsRepuestosDeleteRefMutationError = ErrorType<void>;
export type KitsRepuestosDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Repuestos';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Kit. */
export const useKitsRepuestosDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
      TError,
      KitsRepuestosDeleteRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof kitsRepuestosDeleteRef>>,
  TError,
  KitsRepuestosDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getKitsRepuestosDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Kit.
 */
export const kitsRepuestosUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Marca'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getKitsRepuestosUpdateRefMutationKey = () => ['kitsRepuestosUpdateRef'] as const;

export const getKitsRepuestosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
    TError,
    KitsRepuestosUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
  TError,
  KitsRepuestosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
    KitsRepuestosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return kitsRepuestosUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>>;
export type KitsRepuestosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type KitsRepuestosUpdateRefMutationError = ErrorType<void>;
export type KitsRepuestosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Kit. */
export const useKitsRepuestosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
      TError,
      KitsRepuestosUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof kitsRepuestosUpdateRef>>,
  TError,
  KitsRepuestosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getKitsRepuestosUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Kit.
 */
export const kitsRepuestosCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Repuestos'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/KitsRepuestos(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getKitsRepuestosCreateRefMutationKey = () => ['kitsRepuestosCreateRef'] as const;

export const getKitsRepuestosCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
    TError,
    KitsRepuestosCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
  TError,
  KitsRepuestosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getKitsRepuestosCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
    KitsRepuestosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return kitsRepuestosCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type KitsRepuestosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof kitsRepuestosCreateRef>>>;
export type KitsRepuestosCreateRefMutationBody = BodyType<ReferenceCreate>;
export type KitsRepuestosCreateRefMutationError = ErrorType<void>;
export type KitsRepuestosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Repuestos';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Kit. */
export const useKitsRepuestosCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
      TError,
      KitsRepuestosCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof kitsRepuestosCreateRef>>,
  TError,
  KitsRepuestosCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getKitsRepuestosCreateRefMutationOptions(options), queryClient);
};
