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
  EntidadReparadoraCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetReparadorParams,
  ListReparadorParams,
  ReferenceCreate,
  ReferenceUpdate,
  Reparador,
  ReparadorCollectionResponseResponse,
  ReparadoresGetTipoDocumentoParams,
  ReparadoresListEntidadesReparadorasParams,
  ReparadoresListTelefonosParams,
  TelefonoCollectionResponseResponse,
  TipoDocumento,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Reparadores
 */
export const listReparador = (params?: MaybeRefOrGetter<ListReparadorParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<ReparadorCollectionResponseResponse>({
    url: `/simaveh/Reparadores`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListReparadorQueryKey = (params?: MaybeRefOrGetter<ListReparadorParams>) => {
  const queryKey = ['simaveh', 'Reparadores', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listReparador>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListReparadorQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listReparador>>> = ({ signal }) =>
    listReparador(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listReparador>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listReparador>>, TError> };
};

export type ListReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof listReparador>>>;
export type ListReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Reparadores */
export function useListReparador<
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listReparador>>, TError>;
} {
  const queryOptions = getListReparadorQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listReparador>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listReparador>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Reparadores
 */
export const createReparador = (reparador: MaybeRefOrGetter<Reparador>, signal?: AbortSignal) => {
  reparador = toValue(reparador);

  return httpClient<Reparador>({
    url: `/simaveh/Reparadores`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: reparador,
    signal,
  });
};

export const getCreateReparadorMutationKey = () => ['createReparador'] as const;

export const getCreateReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createReparador>>,
    TError,
    CreateReparadorMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createReparador>>,
  TError,
  CreateReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getCreateReparadorMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createReparador>>, CreateReparadorMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createReparador(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof createReparador>>>;
export type CreateReparadorMutationBody = BodyType<Reparador>;
export type CreateReparadorMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateReparadorMutationVariables = { data: BodyType<Reparador> };

/** @summary Add new entity to Reparadores */
export const useCreateReparador = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createReparador>>,
      TError,
      CreateReparadorMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createReparador>>,
  TError,
  CreateReparadorMutationVariables,
  TContext
> => {
  return useMutation(getCreateReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Reparadores by key
 */
export const getReparador = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetReparadorParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Reparador>({ url: `/simaveh/Reparadores(${id})`, method: 'GET', params, signal });
};

export const getGetReparadorQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetReparadorParams>,
) => {
  const queryKey = ['simaveh', 'Reparadores(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getReparador>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getReparador>>> = ({ signal }) =>
    getReparador(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getReparador>>, TError>;
  };
};

export type GetReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof getReparador>>>;
export type GetReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Reparadores by key */
export function useGetReparador<
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetReparadorParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getReparador>>, TError>;
} {
  const queryOptions = getGetReparadorQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getReparador>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getReparador>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Reparador existente (todas sus propiedades).
 */
export const replaceReparador = (
  id: MaybeRefOrGetter<number>,
  reparador: MaybeRefOrGetter<Reparador>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  reparador = toValue(reparador);

  return httpClient<void>({
    url: `/simaveh/Reparadores(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: reparador,
    signal,
  });
};

export const getReplaceReparadorMutationKey = () => ['replaceReparador'] as const;

export const getReplaceReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceReparador>>,
    TError,
    ReplaceReparadorMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceReparador>>,
  TError,
  ReplaceReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceReparadorMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceReparador>>,
    ReplaceReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceReparador(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof replaceReparador>>>;
export type ReplaceReparadorMutationBody = BodyType<Reparador>;
export type ReplaceReparadorMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceReparadorMutationVariables = { id: number; data: BodyType<Reparador> };

/** @summary Reemplaza un/a Reparador existente (todas sus propiedades). */
export const useReplaceReparador = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceReparador>>,
      TError,
      ReplaceReparadorMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceReparador>>,
  TError,
  ReplaceReparadorMutationVariables,
  TContext
> => {
  return useMutation(getReplaceReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Reparadores
 */
export const deleteReparador = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Reparadores(${id})`, method: 'DELETE', signal });
};

export const getDeleteReparadorMutationKey = () => ['deleteReparador'] as const;

export const getDeleteReparadorMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteReparador>>,
    TError,
    DeleteReparadorMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteReparador>>,
  TError,
  DeleteReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteReparadorMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteReparador>>, DeleteReparadorMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteReparador(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof deleteReparador>>>;

export type DeleteReparadorMutationError = ErrorType<void | ErrorResponse>;
export type DeleteReparadorMutationVariables = { id: number };

/** @summary Delete entity from Reparadores */
export const useDeleteReparador = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteReparador>>,
      TError,
      DeleteReparadorMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteReparador>>,
  TError,
  DeleteReparadorMutationVariables,
  TContext
> => {
  return useMutation(getDeleteReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Reparadores
 */
export const updateReparador = (
  id: MaybeRefOrGetter<number>,
  reparador: MaybeRefOrGetter<Reparador>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  reparador = toValue(reparador);

  return httpClient<void>({
    url: `/simaveh/Reparadores(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: reparador,
    signal,
  });
};

export const getUpdateReparadorMutationKey = () => ['updateReparador'] as const;

export const getUpdateReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateReparador>>,
    TError,
    UpdateReparadorMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateReparador>>,
  TError,
  UpdateReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateReparadorMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateReparador>>, UpdateReparadorMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateReparador(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof updateReparador>>>;
export type UpdateReparadorMutationBody = BodyType<Reparador>;
export type UpdateReparadorMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateReparadorMutationVariables = { id: number; data: BodyType<Reparador> };

/** @summary Update entity in Reparadores */
export const useUpdateReparador = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateReparador>>,
      TError,
      UpdateReparadorMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateReparador>>,
  TError,
  UpdateReparadorMutationVariables,
  TContext
> => {
  return useMutation(getUpdateReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Get EntidadesReparadoras from Reparadores
 */
export const reparadoresListEntidadesReparadoras = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresListEntidadesReparadorasParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<EntidadReparadoraCollectionResponseResponse>({
    url: `/simaveh/Reparadores(${id})/EntidadesReparadoras`,
    method: 'GET',
    params,
    signal,
  });
};

export const getReparadoresListEntidadesReparadorasQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresListEntidadesReparadorasParams>,
) => {
  const queryKey = ['simaveh', 'Reparadores(', id, ')', 'EntidadesReparadoras', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getReparadoresListEntidadesReparadorasQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresListEntidadesReparadorasParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getReparadoresListEntidadesReparadorasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>> = ({ signal }) =>
    reparadoresListEntidadesReparadoras(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError>;
  };
};

export type ReparadoresListEntidadesReparadorasQueryResult = NonNullable<
  Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>
>;
export type ReparadoresListEntidadesReparadorasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get EntidadesReparadoras from Reparadores */
export function useReparadoresListEntidadesReparadoras<
  TData = Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresListEntidadesReparadorasParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError>;
} {
  const queryOptions = getReparadoresListEntidadesReparadorasQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Telefonos from Reparadores
 */
export const reparadoresListTelefonos = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresListTelefonosParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TelefonoCollectionResponseResponse>({
    url: `/simaveh/Reparadores(${id})/Telefonos`,
    method: 'GET',
    params,
    signal,
  });
};

export const getReparadoresListTelefonosQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresListTelefonosParams>,
) => {
  const queryKey = ['simaveh', 'Reparadores(', id, ')', 'Telefonos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof reparadoresListTelefonos>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getReparadoresListTelefonosQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresListTelefonosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getReparadoresListTelefonosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresListTelefonos>>> = ({ signal }) =>
    reparadoresListTelefonos(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError>;
  };
};

export type ReparadoresListTelefonosQueryResult = NonNullable<Awaited<ReturnType<typeof reparadoresListTelefonos>>>;
export type ReparadoresListTelefonosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Telefonos from Reparadores */
export function useReparadoresListTelefonos<
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresListTelefonosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError>;
} {
  const queryOptions = getReparadoresListTelefonosQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof reparadoresListTelefonos>>,
    TError
  >;

  return query;
}

/**
 * @summary Get TipoDocumento from Reparadores
 */
export const reparadoresGetTipoDocumento = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresGetTipoDocumentoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TipoDocumento>({ url: `/simaveh/Reparadores(${id})/TipoDocumento`, method: 'GET', params, signal });
};

export const getReparadoresGetTipoDocumentoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresGetTipoDocumentoParams>,
) => {
  const queryKey = ['simaveh', 'Reparadores(', id, ')', 'TipoDocumento', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getReparadoresGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresGetTipoDocumentoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>>;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getReparadoresGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>> = ({ signal }) =>
    reparadoresGetTipoDocumento(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError>;
  };
};

export type ReparadoresGetTipoDocumentoQueryResult = NonNullable<
  Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>
>;
export type ReparadoresGetTipoDocumentoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get TipoDocumento from Reparadores */
export function useReparadoresGetTipoDocumento<
  TData = Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<ReparadoresGetTipoDocumentoParams>,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>>;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError>;
} {
  const queryOptions = getReparadoresGetTipoDocumentoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Reparador.
 */
export const reparadoresDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'EntidadesReparadoras' | 'Telefonos'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/Reparadores(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getReparadoresDeleteRefMutationKey = () => ['reparadoresDeleteRef'] as const;

export const getReparadoresDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof reparadoresDeleteRef>>,
    TError,
    ReparadoresDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof reparadoresDeleteRef>>,
  TError,
  ReparadoresDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresDeleteRef>>,
    ReparadoresDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return reparadoresDeleteRef(id, navigationProperty, idRelacionado);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReparadoresDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof reparadoresDeleteRef>>>;

export type ReparadoresDeleteRefMutationError = ErrorType<void>;
export type ReparadoresDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'EntidadesReparadoras' | 'Telefonos';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Reparador. */
export const useReparadoresDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof reparadoresDeleteRef>>,
      TError,
      ReparadoresDeleteRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof reparadoresDeleteRef>>,
  TError,
  ReparadoresDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getReparadoresDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Reparador.
 */
export const reparadoresUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'TipoDocumento'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Reparadores(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getReparadoresUpdateRefMutationKey = () => ['reparadoresUpdateRef'] as const;

export const getReparadoresUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof reparadoresUpdateRef>>,
    TError,
    ReparadoresUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof reparadoresUpdateRef>>,
  TError,
  ReparadoresUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresUpdateRef>>,
    ReparadoresUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return reparadoresUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReparadoresUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof reparadoresUpdateRef>>>;
export type ReparadoresUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type ReparadoresUpdateRefMutationError = ErrorType<void>;
export type ReparadoresUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'TipoDocumento';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Reparador. */
export const useReparadoresUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof reparadoresUpdateRef>>,
      TError,
      ReparadoresUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof reparadoresUpdateRef>>,
  TError,
  ReparadoresUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getReparadoresUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Reparador.
 */
export const reparadoresCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'EntidadesReparadoras' | 'Telefonos'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Reparadores(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getReparadoresCreateRefMutationKey = () => ['reparadoresCreateRef'] as const;

export const getReparadoresCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof reparadoresCreateRef>>,
    TError,
    ReparadoresCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof reparadoresCreateRef>>,
  TError,
  ReparadoresCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresCreateRef>>,
    ReparadoresCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return reparadoresCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReparadoresCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof reparadoresCreateRef>>>;
export type ReparadoresCreateRefMutationBody = BodyType<ReferenceCreate>;
export type ReparadoresCreateRefMutationError = ErrorType<void>;
export type ReparadoresCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'EntidadesReparadoras' | 'Telefonos';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Reparador. */
export const useReparadoresCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof reparadoresCreateRef>>,
      TError,
      ReparadoresCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof reparadoresCreateRef>>,
  TError,
  ReparadoresCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getReparadoresCreateRefMutationOptions(options), queryClient);
};
