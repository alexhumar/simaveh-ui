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
  DireccionCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetDireccionParams,
  ListDireccionParams,
  Localidad,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Direcciones
 */
export const listDireccion = (params?: MaybeRefOrGetter<ListDireccionParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<DireccionCollectionResponseResponse>({
    url: `/simaveh/Direcciones`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListDireccionQueryKey = (params?: MaybeRefOrGetter<ListDireccionParams>) => {
  const queryKey = ['simaveh', 'Direcciones', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listDireccion>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListDireccionParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListDireccionQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listDireccion>>> = ({ signal }) =>
    listDireccion(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listDireccion>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listDireccion>>, TError> };
};

export type ListDireccionQueryResult = NonNullable<Awaited<ReturnType<typeof listDireccion>>>;
export type ListDireccionQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Direcciones */
export function useListDireccion<
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListDireccionParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listDireccion>>, TError>;
} {
  const queryOptions = getListDireccionQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listDireccion>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listDireccion>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Direcciones
 */
export const createDireccion = (direccion: MaybeRefOrGetter<Direccion>, signal?: AbortSignal) => {
  direccion = toValue(direccion);

  return httpClient<Direccion>({
    url: `/simaveh/Direcciones`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: direccion,
    signal,
  });
};

export const getCreateDireccionMutationKey = () => ['createDireccion'] as const;

export const getCreateDireccionMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createDireccion>>,
    TError,
    CreateDireccionMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createDireccion>>,
  TError,
  CreateDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getCreateDireccionMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createDireccion>>, CreateDireccionMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createDireccion(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof createDireccion>>>;
export type CreateDireccionMutationBody = BodyType<Direccion>;
export type CreateDireccionMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateDireccionMutationVariables = { data: BodyType<Direccion> };

/** @summary Add new entity to Direcciones */
export const useCreateDireccion = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createDireccion>>,
      TError,
      CreateDireccionMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createDireccion>>,
  TError,
  CreateDireccionMutationVariables,
  TContext
> => {
  return useMutation(getCreateDireccionMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Direcciones by key
 */
export const getDireccion = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetDireccionParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Direccion>({ url: `/simaveh/Direcciones(${id})`, method: 'GET', params, signal });
};

export const getGetDireccionQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetDireccionParams>,
) => {
  const queryKey = ['simaveh', 'Direcciones(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getDireccion>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetDireccionParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetDireccionQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getDireccion>>> = ({ signal }) =>
    getDireccion(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getDireccion>>, TError>;
  };
};

export type GetDireccionQueryResult = NonNullable<Awaited<ReturnType<typeof getDireccion>>>;
export type GetDireccionQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Direcciones by key */
export function useGetDireccion<
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetDireccionParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getDireccion>>, TError>;
} {
  const queryOptions = getGetDireccionQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getDireccion>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getDireccion>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Direccion existente (todas sus propiedades).
 */
export const replaceDireccion = (
  id: MaybeRefOrGetter<number>,
  direccion: MaybeRefOrGetter<Direccion>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  direccion = toValue(direccion);

  return httpClient<void>({
    url: `/simaveh/Direcciones(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: direccion,
    signal,
  });
};

export const getReplaceDireccionMutationKey = () => ['replaceDireccion'] as const;

export const getReplaceDireccionMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceDireccion>>,
    TError,
    ReplaceDireccionMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceDireccion>>,
  TError,
  ReplaceDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceDireccionMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceDireccion>>,
    ReplaceDireccionMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceDireccion(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof replaceDireccion>>>;
export type ReplaceDireccionMutationBody = BodyType<Direccion>;
export type ReplaceDireccionMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceDireccionMutationVariables = { id: number; data: BodyType<Direccion> };

/** @summary Reemplaza un/a Direccion existente (todas sus propiedades). */
export const useReplaceDireccion = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceDireccion>>,
      TError,
      ReplaceDireccionMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceDireccion>>,
  TError,
  ReplaceDireccionMutationVariables,
  TContext
> => {
  return useMutation(getReplaceDireccionMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Direcciones
 */
export const deleteDireccion = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Direcciones(${id})`, method: 'DELETE', signal });
};

export const getDeleteDireccionMutationKey = () => ['deleteDireccion'] as const;

export const getDeleteDireccionMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteDireccion>>,
    TError,
    DeleteDireccionMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteDireccion>>,
  TError,
  DeleteDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteDireccionMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteDireccion>>, DeleteDireccionMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteDireccion(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof deleteDireccion>>>;

export type DeleteDireccionMutationError = ErrorType<void | ErrorResponse>;
export type DeleteDireccionMutationVariables = { id: number };

/** @summary Delete entity from Direcciones */
export const useDeleteDireccion = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteDireccion>>,
      TError,
      DeleteDireccionMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteDireccion>>,
  TError,
  DeleteDireccionMutationVariables,
  TContext
> => {
  return useMutation(getDeleteDireccionMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Direcciones
 */
export const updateDireccion = (
  id: MaybeRefOrGetter<number>,
  direccion: MaybeRefOrGetter<Direccion>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  direccion = toValue(direccion);

  return httpClient<void>({
    url: `/simaveh/Direcciones(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: direccion,
    signal,
  });
};

export const getUpdateDireccionMutationKey = () => ['updateDireccion'] as const;

export const getUpdateDireccionMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateDireccion>>,
    TError,
    UpdateDireccionMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateDireccion>>,
  TError,
  UpdateDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateDireccionMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateDireccion>>, UpdateDireccionMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateDireccion(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof updateDireccion>>>;
export type UpdateDireccionMutationBody = BodyType<Direccion>;
export type UpdateDireccionMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateDireccionMutationVariables = { id: number; data: BodyType<Direccion> };

/** @summary Update entity in Direcciones */
export const useUpdateDireccion = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateDireccion>>,
      TError,
      UpdateDireccionMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateDireccion>>,
  TError,
  UpdateDireccionMutationVariables,
  TContext
> => {
  return useMutation(getUpdateDireccionMutationOptions(options), queryClient);
};
/**
 * @summary Get Localidad from Direcciones
 */
export const direccionesGetLocalidad = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<Localidad>({ url: `/simaveh/Direcciones(${id})/Localidad`, method: 'GET', signal });
};

export const getDireccionesGetLocalidadQueryKey = (id: MaybeRefOrGetter<number>) => {
  const queryKey = ['simaveh', 'Direcciones(', id, ')', 'Localidad'] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof direccionesGetLocalidad>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getDireccionesGetLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getDireccionesGetLocalidadQueryKey(id);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof direccionesGetLocalidad>>> = ({ signal }) =>
    direccionesGetLocalidad(id, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError>;
  };
};

export type DireccionesGetLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof direccionesGetLocalidad>>>;
export type DireccionesGetLocalidadQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Localidad from Direcciones */
export function useDireccionesGetLocalidad<
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError>;
} {
  const queryOptions = getDireccionesGetLocalidadQueryOptions(id, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof direccionesGetLocalidad>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Direccion.
 */
export const direccionesUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Localidad'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Direcciones(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getDireccionesUpdateRefMutationKey = () => ['direccionesUpdateRef'] as const;

export const getDireccionesUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof direccionesUpdateRef>>,
    TError,
    DireccionesUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof direccionesUpdateRef>>,
  TError,
  DireccionesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getDireccionesUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof direccionesUpdateRef>>,
    DireccionesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return direccionesUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type DireccionesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof direccionesUpdateRef>>>;
export type DireccionesUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type DireccionesUpdateRefMutationError = ErrorType<void>;
export type DireccionesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Localidad';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Direccion. */
export const useDireccionesUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof direccionesUpdateRef>>,
      TError,
      DireccionesUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof direccionesUpdateRef>>,
  TError,
  DireccionesUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getDireccionesUpdateRefMutationOptions(options), queryClient);
};
