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
  GetLocalidadParams,
  ListLocalidadParams,
  Localidad,
  LocalidadCollectionResponseResponse,
  LocalidadesGetPartidoParams,
  Partido,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Localidades
 */
export const listLocalidad = (params?: MaybeRefOrGetter<ListLocalidadParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<LocalidadCollectionResponseResponse>({
    url: `/simaveh/Localidades`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListLocalidadQueryKey = (params?: MaybeRefOrGetter<ListLocalidadParams>) => {
  const queryKey = ['simaveh', 'Localidades', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listLocalidad>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListLocalidadParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListLocalidadQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listLocalidad>>> = ({ signal }) =>
    listLocalidad(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listLocalidad>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listLocalidad>>, TError> };
};

export type ListLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof listLocalidad>>>;
export type ListLocalidadQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Localidades */
export function useListLocalidad<
  TData = Awaited<ReturnType<typeof listLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListLocalidadParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listLocalidad>>, TError>;
} {
  const queryOptions = getListLocalidadQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listLocalidad>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listLocalidad>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listLocalidad>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Localidades
 */
export const createLocalidad = (localidad: MaybeRefOrGetter<Localidad>, signal?: AbortSignal) => {
  localidad = toValue(localidad);

  return httpClient<Localidad>({
    url: `/simaveh/Localidades`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: localidad,
    signal,
  });
};

export const getCreateLocalidadMutationKey = () => ['createLocalidad'] as const;

export const getCreateLocalidadMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createLocalidad>>,
    TError,
    CreateLocalidadMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createLocalidad>>,
  TError,
  CreateLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getCreateLocalidadMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createLocalidad>>, CreateLocalidadMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createLocalidad(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof createLocalidad>>>;
export type CreateLocalidadMutationBody = BodyType<Localidad>;
export type CreateLocalidadMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateLocalidadMutationVariables = { data: BodyType<Localidad> };

/** @summary Add new entity to Localidades */
export const useCreateLocalidad = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createLocalidad>>,
      TError,
      CreateLocalidadMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createLocalidad>>,
  TError,
  CreateLocalidadMutationVariables,
  TContext
> => {
  return useMutation(getCreateLocalidadMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Localidades by key
 */
export const getLocalidad = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetLocalidadParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Localidad>({ url: `/simaveh/Localidades(${id})`, method: 'GET', params, signal });
};

export const getGetLocalidadQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetLocalidadParams>,
) => {
  const queryKey = ['simaveh', 'Localidades(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getLocalidad>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetLocalidadParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetLocalidadQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getLocalidad>>> = ({ signal }) =>
    getLocalidad(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getLocalidad>>, TError>;
  };
};

export type GetLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof getLocalidad>>>;
export type GetLocalidadQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Localidades by key */
export function useGetLocalidad<
  TData = Awaited<ReturnType<typeof getLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetLocalidadParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getLocalidad>>, TError>;
} {
  const queryOptions = getGetLocalidadQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getLocalidad>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getLocalidad>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getLocalidad>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Localidad existente (todas sus propiedades).
 */
export const replaceLocalidad = (
  id: MaybeRefOrGetter<number>,
  localidad: MaybeRefOrGetter<Localidad>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  localidad = toValue(localidad);

  return httpClient<void>({
    url: `/simaveh/Localidades(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: localidad,
    signal,
  });
};

export const getReplaceLocalidadMutationKey = () => ['replaceLocalidad'] as const;

export const getReplaceLocalidadMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceLocalidad>>,
    TError,
    ReplaceLocalidadMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceLocalidad>>,
  TError,
  ReplaceLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceLocalidadMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceLocalidad>>,
    ReplaceLocalidadMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceLocalidad(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof replaceLocalidad>>>;
export type ReplaceLocalidadMutationBody = BodyType<Localidad>;
export type ReplaceLocalidadMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceLocalidadMutationVariables = { id: number; data: BodyType<Localidad> };

/** @summary Reemplaza un/a Localidad existente (todas sus propiedades). */
export const useReplaceLocalidad = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceLocalidad>>,
      TError,
      ReplaceLocalidadMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceLocalidad>>,
  TError,
  ReplaceLocalidadMutationVariables,
  TContext
> => {
  return useMutation(getReplaceLocalidadMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Localidades
 */
export const deleteLocalidad = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Localidades(${id})`, method: 'DELETE', signal });
};

export const getDeleteLocalidadMutationKey = () => ['deleteLocalidad'] as const;

export const getDeleteLocalidadMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteLocalidad>>,
    TError,
    DeleteLocalidadMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteLocalidad>>,
  TError,
  DeleteLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteLocalidadMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteLocalidad>>, DeleteLocalidadMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteLocalidad(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof deleteLocalidad>>>;

export type DeleteLocalidadMutationError = ErrorType<void | ErrorResponse>;
export type DeleteLocalidadMutationVariables = { id: number };

/** @summary Delete entity from Localidades */
export const useDeleteLocalidad = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteLocalidad>>,
      TError,
      DeleteLocalidadMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteLocalidad>>,
  TError,
  DeleteLocalidadMutationVariables,
  TContext
> => {
  return useMutation(getDeleteLocalidadMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Localidades
 */
export const updateLocalidad = (
  id: MaybeRefOrGetter<number>,
  localidad: MaybeRefOrGetter<Localidad>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  localidad = toValue(localidad);

  return httpClient<void>({
    url: `/simaveh/Localidades(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: localidad,
    signal,
  });
};

export const getUpdateLocalidadMutationKey = () => ['updateLocalidad'] as const;

export const getUpdateLocalidadMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateLocalidad>>,
    TError,
    UpdateLocalidadMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateLocalidad>>,
  TError,
  UpdateLocalidadMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateLocalidadMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateLocalidad>>, UpdateLocalidadMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateLocalidad(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateLocalidadMutationResult = NonNullable<Awaited<ReturnType<typeof updateLocalidad>>>;
export type UpdateLocalidadMutationBody = BodyType<Localidad>;
export type UpdateLocalidadMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateLocalidadMutationVariables = { id: number; data: BodyType<Localidad> };

/** @summary Update entity in Localidades */
export const useUpdateLocalidad = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateLocalidad>>,
      TError,
      UpdateLocalidadMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateLocalidad>>,
  TError,
  UpdateLocalidadMutationVariables,
  TContext
> => {
  return useMutation(getUpdateLocalidadMutationOptions(options), queryClient);
};
/**
 * @summary Get Partido from Localidades
 */
export const localidadesGetPartido = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<LocalidadesGetPartidoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Partido>({ url: `/simaveh/Localidades(${id})/Partido`, method: 'GET', params, signal });
};

export const getLocalidadesGetPartidoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<LocalidadesGetPartidoParams>,
) => {
  const queryKey = ['simaveh', 'Localidades(', id, ')', 'Partido', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof localidadesGetPartido>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getLocalidadesGetPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<LocalidadesGetPartidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getLocalidadesGetPartidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof localidadesGetPartido>>> = ({ signal }) =>
    localidadesGetPartido(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof localidadesGetPartido>>, TError>;
  };
};

export type LocalidadesGetPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof localidadesGetPartido>>>;
export type LocalidadesGetPartidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Partido from Localidades */
export function useLocalidadesGetPartido<
  TData = Awaited<ReturnType<typeof localidadesGetPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<LocalidadesGetPartidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof localidadesGetPartido>>, TError>;
} {
  const queryOptions = getLocalidadesGetPartidoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof localidadesGetPartido>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof localidadesGetPartido>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof localidadesGetPartido>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Localidad.
 */
export const localidadesUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Partido'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Localidades(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getLocalidadesUpdateRefMutationKey = () => ['localidadesUpdateRef'] as const;

export const getLocalidadesUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof localidadesUpdateRef>>,
    TError,
    LocalidadesUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof localidadesUpdateRef>>,
  TError,
  LocalidadesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getLocalidadesUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof localidadesUpdateRef>>,
    LocalidadesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return localidadesUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type LocalidadesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof localidadesUpdateRef>>>;
export type LocalidadesUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type LocalidadesUpdateRefMutationError = ErrorType<void>;
export type LocalidadesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Partido';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Localidad. */
export const useLocalidadesUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof localidadesUpdateRef>>,
      TError,
      LocalidadesUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof localidadesUpdateRef>>,
  TError,
  LocalidadesUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getLocalidadesUpdateRefMutationOptions(options), queryClient);
};
