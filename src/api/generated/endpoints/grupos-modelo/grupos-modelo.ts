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
  GetGrupoModeloParams,
  GrupoModelo,
  GrupoModeloCollectionResponseResponse,
  GruposModeloGetMarcaParams,
  ListGrupoModeloParams,
  Marca,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from GruposModelo
 */
export const listGrupoModelo = (params?: MaybeRefOrGetter<ListGrupoModeloParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<GrupoModeloCollectionResponseResponse>({
    url: `/simaveh/GruposModelo`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListGrupoModeloQueryKey = (params?: MaybeRefOrGetter<ListGrupoModeloParams>) => {
  const queryKey = ['simaveh', 'GruposModelo', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listGrupoModelo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListGrupoModeloParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListGrupoModeloQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listGrupoModelo>>> = ({ signal }) =>
    listGrupoModelo(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listGrupoModelo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listGrupoModelo>>, TError> };
};

export type ListGrupoModeloQueryResult = NonNullable<Awaited<ReturnType<typeof listGrupoModelo>>>;
export type ListGrupoModeloQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from GruposModelo */
export function useListGrupoModelo<
  TData = Awaited<ReturnType<typeof listGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListGrupoModeloParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listGrupoModelo>>, TError>;
} {
  const queryOptions = getListGrupoModeloQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listGrupoModelo>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listGrupoModelo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listGrupoModelo>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to GruposModelo
 */
export const createGrupoModelo = (grupoModelo: MaybeRefOrGetter<GrupoModelo>, signal?: AbortSignal) => {
  grupoModelo = toValue(grupoModelo);

  return httpClient<GrupoModelo>({
    url: `/simaveh/GruposModelo`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: grupoModelo,
    signal,
  });
};

export const getCreateGrupoModeloMutationKey = () => ['createGrupoModelo'] as const;

export const getCreateGrupoModeloMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createGrupoModelo>>,
    TError,
    CreateGrupoModeloMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createGrupoModelo>>,
  TError,
  CreateGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getCreateGrupoModeloMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createGrupoModelo>>,
    CreateGrupoModeloMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createGrupoModelo(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof createGrupoModelo>>>;
export type CreateGrupoModeloMutationBody = BodyType<GrupoModelo>;
export type CreateGrupoModeloMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateGrupoModeloMutationVariables = { data: BodyType<GrupoModelo> };

/** @summary Add new entity to GruposModelo */
export const useCreateGrupoModelo = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createGrupoModelo>>,
      TError,
      CreateGrupoModeloMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createGrupoModelo>>,
  TError,
  CreateGrupoModeloMutationVariables,
  TContext
> => {
  return useMutation(getCreateGrupoModeloMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from GruposModelo by key
 */
export const getGrupoModelo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetGrupoModeloParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<GrupoModelo>({ url: `/simaveh/GruposModelo(${id})`, method: 'GET', params, signal });
};

export const getGetGrupoModeloQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetGrupoModeloParams>,
) => {
  const queryKey = ['simaveh', 'GruposModelo(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getGrupoModelo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetGrupoModeloQueryOptions = <
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetGrupoModeloParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetGrupoModeloQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getGrupoModelo>>> = ({ signal }) =>
    getGrupoModelo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getGrupoModelo>>, TError>;
  };
};

export type GetGrupoModeloQueryResult = NonNullable<Awaited<ReturnType<typeof getGrupoModelo>>>;
export type GetGrupoModeloQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from GruposModelo by key */
export function useGetGrupoModelo<
  TData = Awaited<ReturnType<typeof getGrupoModelo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetGrupoModeloParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getGrupoModelo>>, TError>;
} {
  const queryOptions = getGetGrupoModeloQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getGrupoModelo>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getGrupoModelo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getGrupoModelo>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a GrupoModelo existente (todas sus propiedades).
 */
export const replaceGrupoModelo = (
  id: MaybeRefOrGetter<number>,
  grupoModelo: MaybeRefOrGetter<GrupoModelo>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  grupoModelo = toValue(grupoModelo);

  return httpClient<void>({
    url: `/simaveh/GruposModelo(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: grupoModelo,
    signal,
  });
};

export const getReplaceGrupoModeloMutationKey = () => ['replaceGrupoModelo'] as const;

export const getReplaceGrupoModeloMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceGrupoModelo>>,
    TError,
    ReplaceGrupoModeloMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceGrupoModelo>>,
  TError,
  ReplaceGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceGrupoModeloMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceGrupoModelo>>,
    ReplaceGrupoModeloMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceGrupoModelo(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof replaceGrupoModelo>>>;
export type ReplaceGrupoModeloMutationBody = BodyType<GrupoModelo>;
export type ReplaceGrupoModeloMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceGrupoModeloMutationVariables = { id: number; data: BodyType<GrupoModelo> };

/** @summary Reemplaza un/a GrupoModelo existente (todas sus propiedades). */
export const useReplaceGrupoModelo = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceGrupoModelo>>,
      TError,
      ReplaceGrupoModeloMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceGrupoModelo>>,
  TError,
  ReplaceGrupoModeloMutationVariables,
  TContext
> => {
  return useMutation(getReplaceGrupoModeloMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from GruposModelo
 */
export const deleteGrupoModelo = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/GruposModelo(${id})`, method: 'DELETE', signal });
};

export const getDeleteGrupoModeloMutationKey = () => ['deleteGrupoModelo'] as const;

export const getDeleteGrupoModeloMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteGrupoModelo>>,
    TError,
    DeleteGrupoModeloMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteGrupoModelo>>,
  TError,
  DeleteGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteGrupoModeloMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteGrupoModelo>>,
    DeleteGrupoModeloMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteGrupoModelo(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof deleteGrupoModelo>>>;

export type DeleteGrupoModeloMutationError = ErrorType<void | ErrorResponse>;
export type DeleteGrupoModeloMutationVariables = { id: number };

/** @summary Delete entity from GruposModelo */
export const useDeleteGrupoModelo = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteGrupoModelo>>,
      TError,
      DeleteGrupoModeloMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteGrupoModelo>>,
  TError,
  DeleteGrupoModeloMutationVariables,
  TContext
> => {
  return useMutation(getDeleteGrupoModeloMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in GruposModelo
 */
export const updateGrupoModelo = (
  id: MaybeRefOrGetter<number>,
  grupoModelo: MaybeRefOrGetter<GrupoModelo>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  grupoModelo = toValue(grupoModelo);

  return httpClient<void>({
    url: `/simaveh/GruposModelo(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: grupoModelo,
    signal,
  });
};

export const getUpdateGrupoModeloMutationKey = () => ['updateGrupoModelo'] as const;

export const getUpdateGrupoModeloMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateGrupoModelo>>,
    TError,
    UpdateGrupoModeloMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateGrupoModelo>>,
  TError,
  UpdateGrupoModeloMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateGrupoModeloMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateGrupoModelo>>,
    UpdateGrupoModeloMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateGrupoModelo(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateGrupoModeloMutationResult = NonNullable<Awaited<ReturnType<typeof updateGrupoModelo>>>;
export type UpdateGrupoModeloMutationBody = BodyType<GrupoModelo>;
export type UpdateGrupoModeloMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateGrupoModeloMutationVariables = { id: number; data: BodyType<GrupoModelo> };

/** @summary Update entity in GruposModelo */
export const useUpdateGrupoModelo = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateGrupoModelo>>,
      TError,
      UpdateGrupoModeloMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateGrupoModelo>>,
  TError,
  UpdateGrupoModeloMutationVariables,
  TContext
> => {
  return useMutation(getUpdateGrupoModeloMutationOptions(options), queryClient);
};
/**
 * @summary Get Marca from GruposModelo
 */
export const gruposModeloGetMarca = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GruposModeloGetMarcaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Marca>({ url: `/simaveh/GruposModelo(${id})/Marca`, method: 'GET', params, signal });
};

export const getGruposModeloGetMarcaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GruposModeloGetMarcaParams>,
) => {
  const queryKey = ['simaveh', 'GruposModelo(', id, ')', 'Marca', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof gruposModeloGetMarca>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGruposModeloGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GruposModeloGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGruposModeloGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof gruposModeloGetMarca>>> = ({ signal }) =>
    gruposModeloGetMarca(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError>;
  };
};

export type GruposModeloGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof gruposModeloGetMarca>>>;
export type GruposModeloGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from GruposModelo */
export function useGruposModeloGetMarca<
  TData = Awaited<ReturnType<typeof gruposModeloGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GruposModeloGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError>;
} {
  const queryOptions = getGruposModeloGetMarcaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof gruposModeloGetMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof gruposModeloGetMarca>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de GrupoModelo.
 */
export const gruposModeloUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Marca'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/GruposModelo(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getGruposModeloUpdateRefMutationKey = () => ['gruposModeloUpdateRef'] as const;

export const getGruposModeloUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
    TError,
    GruposModeloUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
  TError,
  GruposModeloUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getGruposModeloUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
    GruposModeloUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return gruposModeloUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type GruposModeloUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof gruposModeloUpdateRef>>>;
export type GruposModeloUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type GruposModeloUpdateRefMutationError = ErrorType<void>;
export type GruposModeloUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de GrupoModelo. */
export const useGruposModeloUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
      TError,
      GruposModeloUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof gruposModeloUpdateRef>>,
  TError,
  GruposModeloUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getGruposModeloUpdateRefMutationOptions(options), queryClient);
};
