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
  Automovil,
  AutomovilCollectionResponseResponse,
  AutomovilesGetUsuarioParams,
  AutomovilesListServiciosReparadoresParams,
  ErrorResponse,
  ErroresValidacion,
  GetAutomovilParams,
  ListAutomovilParams,
  ReferenceCreate,
  ReferenceUpdate,
  ServicioReparador,
  ServicioReparadorCollectionResponseResponse,
  Usuario,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Automoviles
 */
export const listAutomovil = (params?: MaybeRefOrGetter<ListAutomovilParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<AutomovilCollectionResponseResponse>({
    url: `/simaveh/Automoviles`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListAutomovilQueryKey = (params?: MaybeRefOrGetter<ListAutomovilParams>) => {
  const queryKey = ['simaveh', 'Automoviles', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listAutomovil>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListAutomovilQueryOptions = <
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListAutomovilParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListAutomovilQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listAutomovil>>> = ({ signal }) =>
    listAutomovil(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listAutomovil>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listAutomovil>>, TError> };
};

export type ListAutomovilQueryResult = NonNullable<Awaited<ReturnType<typeof listAutomovil>>>;
export type ListAutomovilQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Automoviles */
export function useListAutomovil<
  TData = Awaited<ReturnType<typeof listAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListAutomovilParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listAutomovil>>, TError>;
} {
  const queryOptions = getListAutomovilQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listAutomovil>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listAutomovil>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listAutomovil>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Automoviles
 */
export const createAutomovil = (automovil: MaybeRefOrGetter<Automovil>, signal?: AbortSignal) => {
  automovil = toValue(automovil);

  return httpClient<Automovil>({
    url: `/simaveh/Automoviles`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: automovil,
    signal,
  });
};

export const getCreateAutomovilMutationKey = () => ['createAutomovil'] as const;

export const getCreateAutomovilMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createAutomovil>>,
    TError,
    CreateAutomovilMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createAutomovil>>,
  TError,
  CreateAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getCreateAutomovilMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createAutomovil>>, CreateAutomovilMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createAutomovil(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof createAutomovil>>>;
export type CreateAutomovilMutationBody = BodyType<Automovil>;
export type CreateAutomovilMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateAutomovilMutationVariables = { data: BodyType<Automovil> };

/** @summary Add new entity to Automoviles */
export const useCreateAutomovil = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createAutomovil>>,
      TError,
      CreateAutomovilMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createAutomovil>>,
  TError,
  CreateAutomovilMutationVariables,
  TContext
> => {
  return useMutation(getCreateAutomovilMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Automoviles by key
 */
export const getAutomovil = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetAutomovilParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Automovil>({ url: `/simaveh/Automoviles(${id})`, method: 'GET', params, signal });
};

export const getGetAutomovilQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetAutomovilParams>,
) => {
  const queryKey = ['simaveh', 'Automoviles(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getAutomovil>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetAutomovilQueryOptions = <
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetAutomovilParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetAutomovilQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getAutomovil>>> = ({ signal }) =>
    getAutomovil(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getAutomovil>>, TError>;
  };
};

export type GetAutomovilQueryResult = NonNullable<Awaited<ReturnType<typeof getAutomovil>>>;
export type GetAutomovilQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Automoviles by key */
export function useGetAutomovil<
  TData = Awaited<ReturnType<typeof getAutomovil>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetAutomovilParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getAutomovil>>, TError>;
} {
  const queryOptions = getGetAutomovilQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getAutomovil>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getAutomovil>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getAutomovil>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Automovil existente (todas sus propiedades).
 */
export const replaceAutomovil = (
  id: MaybeRefOrGetter<number>,
  automovil: MaybeRefOrGetter<Automovil>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  automovil = toValue(automovil);

  return httpClient<void>({
    url: `/simaveh/Automoviles(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: automovil,
    signal,
  });
};

export const getReplaceAutomovilMutationKey = () => ['replaceAutomovil'] as const;

export const getReplaceAutomovilMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceAutomovil>>,
    TError,
    ReplaceAutomovilMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceAutomovil>>,
  TError,
  ReplaceAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceAutomovilMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceAutomovil>>,
    ReplaceAutomovilMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceAutomovil(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof replaceAutomovil>>>;
export type ReplaceAutomovilMutationBody = BodyType<Automovil>;
export type ReplaceAutomovilMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceAutomovilMutationVariables = { id: number; data: BodyType<Automovil> };

/** @summary Reemplaza un/a Automovil existente (todas sus propiedades). */
export const useReplaceAutomovil = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceAutomovil>>,
      TError,
      ReplaceAutomovilMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceAutomovil>>,
  TError,
  ReplaceAutomovilMutationVariables,
  TContext
> => {
  return useMutation(getReplaceAutomovilMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Automoviles
 */
export const deleteAutomovil = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Automoviles(${id})`, method: 'DELETE', signal });
};

export const getDeleteAutomovilMutationKey = () => ['deleteAutomovil'] as const;

export const getDeleteAutomovilMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteAutomovil>>,
    TError,
    DeleteAutomovilMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteAutomovil>>,
  TError,
  DeleteAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteAutomovilMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteAutomovil>>, DeleteAutomovilMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteAutomovil(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAutomovil>>>;

export type DeleteAutomovilMutationError = ErrorType<void | ErrorResponse>;
export type DeleteAutomovilMutationVariables = { id: number };

/** @summary Delete entity from Automoviles */
export const useDeleteAutomovil = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteAutomovil>>,
      TError,
      DeleteAutomovilMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteAutomovil>>,
  TError,
  DeleteAutomovilMutationVariables,
  TContext
> => {
  return useMutation(getDeleteAutomovilMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Automoviles
 */
export const updateAutomovil = (
  id: MaybeRefOrGetter<number>,
  automovil: MaybeRefOrGetter<Automovil>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  automovil = toValue(automovil);

  return httpClient<void>({
    url: `/simaveh/Automoviles(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: automovil,
    signal,
  });
};

export const getUpdateAutomovilMutationKey = () => ['updateAutomovil'] as const;

export const getUpdateAutomovilMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateAutomovil>>,
    TError,
    UpdateAutomovilMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateAutomovil>>,
  TError,
  UpdateAutomovilMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateAutomovilMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateAutomovil>>, UpdateAutomovilMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateAutomovil(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateAutomovilMutationResult = NonNullable<Awaited<ReturnType<typeof updateAutomovil>>>;
export type UpdateAutomovilMutationBody = BodyType<Automovil>;
export type UpdateAutomovilMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateAutomovilMutationVariables = { id: number; data: BodyType<Automovil> };

/** @summary Update entity in Automoviles */
export const useUpdateAutomovil = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateAutomovil>>,
      TError,
      UpdateAutomovilMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateAutomovil>>,
  TError,
  UpdateAutomovilMutationVariables,
  TContext
> => {
  return useMutation(getUpdateAutomovilMutationOptions(options), queryClient);
};
/**
 * @summary Get ServiciosReparadores from Automoviles
 */
export const automovilesListServiciosReparadores = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AutomovilesListServiciosReparadoresParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ServicioReparadorCollectionResponseResponse>({
    url: `/simaveh/Automoviles(${id})/ServiciosReparadores`,
    method: 'GET',
    params,
    signal,
  });
};

export const getAutomovilesListServiciosReparadoresQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AutomovilesListServiciosReparadoresParams>,
) => {
  const queryKey = ['simaveh', 'Automoviles(', id, ')', 'ServiciosReparadores', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getAutomovilesListServiciosReparadoresQueryOptions = <
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AutomovilesListServiciosReparadoresParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getAutomovilesListServiciosReparadoresQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>> = ({ signal }) =>
    automovilesListServiciosReparadores(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError>;
  };
};

export type AutomovilesListServiciosReparadoresQueryResult = NonNullable<
  Awaited<ReturnType<typeof automovilesListServiciosReparadores>>
>;
export type AutomovilesListServiciosReparadoresQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get ServiciosReparadores from Automoviles */
export function useAutomovilesListServiciosReparadores<
  TData = Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AutomovilesListServiciosReparadoresParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError>;
} {
  const queryOptions = getAutomovilesListServiciosReparadoresQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof automovilesListServiciosReparadores>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof automovilesListServiciosReparadores>>,
    TError
  >;

  return query;
}

/**
 * @summary Crea un elemento de ServiciosReparadores ya vinculado a este/a Automovil.
 */
export const automovilesCreateServiciosReparadores = (
  id: MaybeRefOrGetter<number>,
  servicioReparador: MaybeRefOrGetter<ServicioReparador>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  servicioReparador = toValue(servicioReparador);

  return httpClient<ServicioReparador>({
    url: `/simaveh/Automoviles(${id})/ServiciosReparadores`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: servicioReparador,
    signal,
  });
};

export const getAutomovilesCreateServiciosReparadoresMutationKey = () =>
  ['automovilesCreateServiciosReparadores'] as const;

export const getAutomovilesCreateServiciosReparadoresMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
    TError,
    AutomovilesCreateServiciosReparadoresMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
  TError,
  AutomovilesCreateServiciosReparadoresMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesCreateServiciosReparadoresMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
    AutomovilesCreateServiciosReparadoresMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return automovilesCreateServiciosReparadores(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesCreateServiciosReparadoresMutationResult = NonNullable<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>
>;
export type AutomovilesCreateServiciosReparadoresMutationBody = BodyType<ServicioReparador>;
export type AutomovilesCreateServiciosReparadoresMutationError = ErrorType<ErroresValidacion | void>;
export type AutomovilesCreateServiciosReparadoresMutationVariables = { id: number; data: BodyType<ServicioReparador> };

/** @summary Crea un elemento de ServiciosReparadores ya vinculado a este/a Automovil. */
export const useAutomovilesCreateServiciosReparadores = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
      TError,
      AutomovilesCreateServiciosReparadoresMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof automovilesCreateServiciosReparadores>>,
  TError,
  AutomovilesCreateServiciosReparadoresMutationVariables,
  TContext
> => {
  return useMutation(getAutomovilesCreateServiciosReparadoresMutationOptions(options), queryClient);
};
/**
 * @summary Get Usuario from Automoviles
 */
export const automovilesGetUsuario = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AutomovilesGetUsuarioParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Usuario>({ url: `/simaveh/Automoviles(${id})/Usuario`, method: 'GET', params, signal });
};

export const getAutomovilesGetUsuarioQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AutomovilesGetUsuarioParams>,
) => {
  const queryKey = ['simaveh', 'Automoviles(', id, ')', 'Usuario', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof automovilesGetUsuario>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getAutomovilesGetUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AutomovilesGetUsuarioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getAutomovilesGetUsuarioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof automovilesGetUsuario>>> = ({ signal }) =>
    automovilesGetUsuario(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof automovilesGetUsuario>>, TError>;
  };
};

export type AutomovilesGetUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof automovilesGetUsuario>>>;
export type AutomovilesGetUsuarioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Usuario from Automoviles */
export function useAutomovilesGetUsuario<
  TData = Awaited<ReturnType<typeof automovilesGetUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<AutomovilesGetUsuarioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof automovilesGetUsuario>>, TError>;
} {
  const queryOptions = getAutomovilesGetUsuarioQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof automovilesGetUsuario>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof automovilesGetUsuario>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof automovilesGetUsuario>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Automovil.
 */
export const automovilesUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'ModeloVehiculo' | 'Usuario'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Automoviles(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getAutomovilesUpdateRefMutationKey = () => ['automovilesUpdateRef'] as const;

export const getAutomovilesUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof automovilesUpdateRef>>,
    TError,
    AutomovilesUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof automovilesUpdateRef>>,
  TError,
  AutomovilesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesUpdateRef>>,
    AutomovilesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return automovilesUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof automovilesUpdateRef>>>;
export type AutomovilesUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type AutomovilesUpdateRefMutationError = ErrorType<void>;
export type AutomovilesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'ModeloVehiculo' | 'Usuario';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Automovil. */
export const useAutomovilesUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof automovilesUpdateRef>>,
      TError,
      AutomovilesUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof automovilesUpdateRef>>,
  TError,
  AutomovilesUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getAutomovilesUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Automovil.
 */
export const automovilesCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'ServiciosReparadores'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Automoviles(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getAutomovilesCreateRefMutationKey = () => ['automovilesCreateRef'] as const;

export const getAutomovilesCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof automovilesCreateRef>>,
    TError,
    AutomovilesCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof automovilesCreateRef>>,
  TError,
  AutomovilesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getAutomovilesCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof automovilesCreateRef>>,
    AutomovilesCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return automovilesCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type AutomovilesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof automovilesCreateRef>>>;
export type AutomovilesCreateRefMutationBody = BodyType<ReferenceCreate>;
export type AutomovilesCreateRefMutationError = ErrorType<void>;
export type AutomovilesCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'ServiciosReparadores';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Automovil. */
export const useAutomovilesCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof automovilesCreateRef>>,
      TError,
      AutomovilesCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof automovilesCreateRef>>,
  TError,
  AutomovilesCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getAutomovilesCreateRefMutationOptions(options), queryClient);
};
