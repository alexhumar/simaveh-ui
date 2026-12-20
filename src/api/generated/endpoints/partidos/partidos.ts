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
  GetPartidoParams,
  ListPartidoParams,
  LocalidadCollectionResponseResponse,
  Partido,
  PartidoCollectionResponseResponse,
  PartidosGetProvinciaParams,
  PartidosListLocalidadesParams,
  Provincia,
  ReferenceCreate,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Partidos
 */
export const listPartido = (params?: MaybeRefOrGetter<ListPartidoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<PartidoCollectionResponseResponse>({ url: `/simaveh/Partidos`, method: 'GET', params, signal });
};

export const getListPartidoQueryKey = (params?: MaybeRefOrGetter<ListPartidoParams>) => {
  const queryKey = ['simaveh', 'Partidos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listPartido>>, ErrorType<void | ErrorResponse>>;
};

export const getListPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListPartidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListPartidoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPartido>>> = ({ signal }) => listPartido(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPartido>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPartido>>, TError> };
};

export type ListPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof listPartido>>>;
export type ListPartidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Partidos */
export function useListPartido<
  TData = Awaited<ReturnType<typeof listPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListPartidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPartido>>, TError>;
} {
  const queryOptions = getListPartidoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listPartido>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPartido>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listPartido>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Partidos
 */
export const createPartido = (partido: MaybeRefOrGetter<Partido>, signal?: AbortSignal) => {
  partido = toValue(partido);

  return httpClient<Partido>({
    url: `/simaveh/Partidos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: partido,
    signal,
  });
};

export const getCreatePartidoMutationKey = () => ['createPartido'] as const;

export const getCreatePartidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createPartido>>,
    TError,
    CreatePartidoMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof createPartido>>, TError, CreatePartidoMutationVariables, TContext> => {
  const mutationKey = getCreatePartidoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPartido>>, CreatePartidoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createPartido(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof createPartido>>>;
export type CreatePartidoMutationBody = BodyType<Partido>;
export type CreatePartidoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePartidoMutationVariables = { data: BodyType<Partido> };

/** @summary Add new entity to Partidos */
export const useCreatePartido = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPartido>>,
      TError,
      CreatePartidoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createPartido>>,
  TError,
  CreatePartidoMutationVariables,
  TContext
> => {
  return useMutation(getCreatePartidoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Partidos by key
 */
export const getPartido = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPartidoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Partido>({ url: `/simaveh/Partidos(${id})`, method: 'GET', params, signal });
};

export const getGetPartidoQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetPartidoParams>) => {
  const queryKey = ['simaveh', 'Partidos(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getPartido>>, ErrorType<void | ErrorResponse>>;
};

export const getGetPartidoQueryOptions = <
  TData = Awaited<ReturnType<typeof getPartido>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPartidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetPartidoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPartido>>> = ({ signal }) => getPartido(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPartido>>, TError>;
  };
};

export type GetPartidoQueryResult = NonNullable<Awaited<ReturnType<typeof getPartido>>>;
export type GetPartidoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Partidos by key */
export function useGetPartido<TData = Awaited<ReturnType<typeof getPartido>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPartidoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPartido>>, TError> } {
  const queryOptions = getGetPartidoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getPartido>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPartido>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getPartido>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Partido existente (todas sus propiedades).
 */
export const replacePartido = (
  id: MaybeRefOrGetter<number>,
  partido: MaybeRefOrGetter<Partido>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  partido = toValue(partido);

  return httpClient<void>({
    url: `/simaveh/Partidos(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: partido,
    signal,
  });
};

export const getReplacePartidoMutationKey = () => ['replacePartido'] as const;

export const getReplacePartidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePartido>>,
    TError,
    ReplacePartidoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replacePartido>>,
  TError,
  ReplacePartidoMutationVariables,
  TContext
> => {
  const mutationKey = getReplacePartidoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePartido>>, ReplacePartidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePartido(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof replacePartido>>>;
export type ReplacePartidoMutationBody = BodyType<Partido>;
export type ReplacePartidoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePartidoMutationVariables = { id: number; data: BodyType<Partido> };

/** @summary Reemplaza un/a Partido existente (todas sus propiedades). */
export const useReplacePartido = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePartido>>,
      TError,
      ReplacePartidoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replacePartido>>,
  TError,
  ReplacePartidoMutationVariables,
  TContext
> => {
  return useMutation(getReplacePartidoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Partidos
 */
export const deletePartido = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Partidos(${id})`, method: 'DELETE', signal });
};

export const getDeletePartidoMutationKey = () => ['deletePartido'] as const;

export const getDeletePartidoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deletePartido>>,
    TError,
    DeletePartidoMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof deletePartido>>, TError, DeletePartidoMutationVariables, TContext> => {
  const mutationKey = getDeletePartidoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePartido>>, DeletePartidoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deletePartido(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof deletePartido>>>;

export type DeletePartidoMutationError = ErrorType<void | ErrorResponse>;
export type DeletePartidoMutationVariables = { id: number };

/** @summary Delete entity from Partidos */
export const useDeletePartido = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePartido>>,
      TError,
      DeletePartidoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deletePartido>>,
  TError,
  DeletePartidoMutationVariables,
  TContext
> => {
  return useMutation(getDeletePartidoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Partidos
 */
export const updatePartido = (
  id: MaybeRefOrGetter<number>,
  partido: MaybeRefOrGetter<Partido>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  partido = toValue(partido);

  return httpClient<void>({
    url: `/simaveh/Partidos(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: partido,
    signal,
  });
};

export const getUpdatePartidoMutationKey = () => ['updatePartido'] as const;

export const getUpdatePartidoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updatePartido>>,
    TError,
    UpdatePartidoMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof updatePartido>>, TError, UpdatePartidoMutationVariables, TContext> => {
  const mutationKey = getUpdatePartidoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePartido>>, UpdatePartidoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updatePartido(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePartidoMutationResult = NonNullable<Awaited<ReturnType<typeof updatePartido>>>;
export type UpdatePartidoMutationBody = BodyType<Partido>;
export type UpdatePartidoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePartidoMutationVariables = { id: number; data: BodyType<Partido> };

/** @summary Update entity in Partidos */
export const useUpdatePartido = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePartido>>,
      TError,
      UpdatePartidoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updatePartido>>,
  TError,
  UpdatePartidoMutationVariables,
  TContext
> => {
  return useMutation(getUpdatePartidoMutationOptions(options), queryClient);
};
/**
 * @summary Get Localidades from Partidos
 */
export const partidosListLocalidades = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PartidosListLocalidadesParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<LocalidadCollectionResponseResponse>({
    url: `/simaveh/Partidos(${id})/Localidades`,
    method: 'GET',
    params,
    signal,
  });
};

export const getPartidosListLocalidadesQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PartidosListLocalidadesParams>,
) => {
  const queryKey = ['simaveh', 'Partidos(', id, ')', 'Localidades', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof partidosListLocalidades>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getPartidosListLocalidadesQueryOptions = <
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PartidosListLocalidadesParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getPartidosListLocalidadesQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof partidosListLocalidades>>> = ({ signal }) =>
    partidosListLocalidades(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof partidosListLocalidades>>, TError>;
  };
};

export type PartidosListLocalidadesQueryResult = NonNullable<Awaited<ReturnType<typeof partidosListLocalidades>>>;
export type PartidosListLocalidadesQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Localidades from Partidos */
export function usePartidosListLocalidades<
  TData = Awaited<ReturnType<typeof partidosListLocalidades>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PartidosListLocalidadesParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof partidosListLocalidades>>, TError>;
} {
  const queryOptions = getPartidosListLocalidadesQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof partidosListLocalidades>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof partidosListLocalidades>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof partidosListLocalidades>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Provincia from Partidos
 */
export const partidosGetProvincia = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PartidosGetProvinciaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Provincia>({ url: `/simaveh/Partidos(${id})/Provincia`, method: 'GET', params, signal });
};

export const getPartidosGetProvinciaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PartidosGetProvinciaParams>,
) => {
  const queryKey = ['simaveh', 'Partidos(', id, ')', 'Provincia', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof partidosGetProvincia>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getPartidosGetProvinciaQueryOptions = <
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PartidosGetProvinciaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getPartidosGetProvinciaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof partidosGetProvincia>>> = ({ signal }) =>
    partidosGetProvincia(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof partidosGetProvincia>>, TError>;
  };
};

export type PartidosGetProvinciaQueryResult = NonNullable<Awaited<ReturnType<typeof partidosGetProvincia>>>;
export type PartidosGetProvinciaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Provincia from Partidos */
export function usePartidosGetProvincia<
  TData = Awaited<ReturnType<typeof partidosGetProvincia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PartidosGetProvinciaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof partidosGetProvincia>>, TError>;
} {
  const queryOptions = getPartidosGetProvinciaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof partidosGetProvincia>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof partidosGetProvincia>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof partidosGetProvincia>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Partido.
 */
export const partidosUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Provincia'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Partidos(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getPartidosUpdateRefMutationKey = () => ['partidosUpdateRef'] as const;

export const getPartidosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof partidosUpdateRef>>,
    TError,
    PartidosUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof partidosUpdateRef>>,
  TError,
  PartidosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPartidosUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof partidosUpdateRef>>,
    PartidosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return partidosUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PartidosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof partidosUpdateRef>>>;
export type PartidosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type PartidosUpdateRefMutationError = ErrorType<void>;
export type PartidosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Provincia';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Partido. */
export const usePartidosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof partidosUpdateRef>>,
      TError,
      PartidosUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof partidosUpdateRef>>,
  TError,
  PartidosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getPartidosUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Partido.
 */
export const partidosCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Localidades'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Partidos(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getPartidosCreateRefMutationKey = () => ['partidosCreateRef'] as const;

export const getPartidosCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof partidosCreateRef>>,
    TError,
    PartidosCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof partidosCreateRef>>,
  TError,
  PartidosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPartidosCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof partidosCreateRef>>,
    PartidosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return partidosCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PartidosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof partidosCreateRef>>>;
export type PartidosCreateRefMutationBody = BodyType<ReferenceCreate>;
export type PartidosCreateRefMutationError = ErrorType<void>;
export type PartidosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Localidades';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Partido. */
export const usePartidosCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof partidosCreateRef>>,
      TError,
      PartidosCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof partidosCreateRef>>,
  TError,
  PartidosCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getPartidosCreateRefMutationOptions(options), queryClient);
};
