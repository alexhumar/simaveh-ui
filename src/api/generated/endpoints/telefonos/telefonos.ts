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
  GetTelefonoParams,
  ListTelefonoParams,
  Persona,
  ReferenceUpdate,
  Telefono,
  TelefonoCollectionResponseResponse,
  TelefonosGetPersonaParams,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Telefonos
 */
export const listTelefono = (params?: MaybeRefOrGetter<ListTelefonoParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<TelefonoCollectionResponseResponse>({ url: `/simaveh/Telefonos`, method: 'GET', params, signal });
};

export const getListTelefonoQueryKey = (params?: MaybeRefOrGetter<ListTelefonoParams>) => {
  const queryKey = ['simaveh', 'Telefonos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listTelefono>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTelefonoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListTelefonoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTelefono>>> = ({ signal }) => listTelefono(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTelefono>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTelefono>>, TError> };
};

export type ListTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof listTelefono>>>;
export type ListTelefonoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Telefonos */
export function useListTelefono<
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListTelefonoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTelefono>>, TError>;
} {
  const queryOptions = getListTelefonoQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listTelefono>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listTelefono>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Telefonos
 */
export const createTelefono = (telefono: MaybeRefOrGetter<Telefono>, signal?: AbortSignal) => {
  telefono = toValue(telefono);

  return httpClient<Telefono>({
    url: `/simaveh/Telefonos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: telefono,
    signal,
  });
};

export const getCreateTelefonoMutationKey = () => ['createTelefono'] as const;

export const getCreateTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createTelefono>>,
    TError,
    CreateTelefonoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTelefono>>,
  TError,
  CreateTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTelefonoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createTelefono>>, CreateTelefonoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createTelefono(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof createTelefono>>>;
export type CreateTelefonoMutationBody = BodyType<Telefono>;
export type CreateTelefonoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateTelefonoMutationVariables = { data: BodyType<Telefono> };

/** @summary Add new entity to Telefonos */
export const useCreateTelefono = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createTelefono>>,
      TError,
      CreateTelefonoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createTelefono>>,
  TError,
  CreateTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getCreateTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Telefonos by key
 */
export const getTelefono = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTelefonoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Telefono>({ url: `/simaveh/Telefonos(${id})`, method: 'GET', params, signal });
};

export const getGetTelefonoQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetTelefonoParams>) => {
  const queryKey = ['simaveh', 'Telefonos(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getTelefono>>, ErrorType<void | ErrorResponse>>;
};

export const getGetTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTelefonoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetTelefonoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTelefono>>> = ({ signal }) =>
    getTelefono(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTelefono>>, TError>;
  };
};

export type GetTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof getTelefono>>>;
export type GetTelefonoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Telefonos by key */
export function useGetTelefono<
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetTelefonoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTelefono>>, TError>;
} {
  const queryOptions = getGetTelefonoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getTelefono>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getTelefono>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Telefono existente (todas sus propiedades).
 */
export const replaceTelefono = (
  id: MaybeRefOrGetter<number>,
  telefono: MaybeRefOrGetter<Telefono>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  telefono = toValue(telefono);

  return httpClient<void>({
    url: `/simaveh/Telefonos(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: telefono,
    signal,
  });
};

export const getReplaceTelefonoMutationKey = () => ['replaceTelefono'] as const;

export const getReplaceTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceTelefono>>,
    TError,
    ReplaceTelefonoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTelefono>>,
  TError,
  ReplaceTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTelefonoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceTelefono>>, ReplaceTelefonoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceTelefono(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceTelefono>>>;
export type ReplaceTelefonoMutationBody = BodyType<Telefono>;
export type ReplaceTelefonoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceTelefonoMutationVariables = { id: number; data: BodyType<Telefono> };

/** @summary Reemplaza un/a Telefono existente (todas sus propiedades). */
export const useReplaceTelefono = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceTelefono>>,
      TError,
      ReplaceTelefonoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceTelefono>>,
  TError,
  ReplaceTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Telefonos
 */
export const deleteTelefono = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Telefonos(${id})`, method: 'DELETE', signal });
};

export const getDeleteTelefonoMutationKey = () => ['deleteTelefono'] as const;

export const getDeleteTelefonoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteTelefono>>,
    TError,
    DeleteTelefonoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTelefono>>,
  TError,
  DeleteTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTelefonoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteTelefono>>, DeleteTelefonoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteTelefono(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteTelefono>>>;

export type DeleteTelefonoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteTelefonoMutationVariables = { id: number };

/** @summary Delete entity from Telefonos */
export const useDeleteTelefono = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteTelefono>>,
      TError,
      DeleteTelefonoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteTelefono>>,
  TError,
  DeleteTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Telefonos
 */
export const updateTelefono = (
  id: MaybeRefOrGetter<number>,
  telefono: MaybeRefOrGetter<Telefono>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  telefono = toValue(telefono);

  return httpClient<void>({
    url: `/simaveh/Telefonos(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: telefono,
    signal,
  });
};

export const getUpdateTelefonoMutationKey = () => ['updateTelefono'] as const;

export const getUpdateTelefonoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateTelefono>>,
    TError,
    UpdateTelefonoMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTelefono>>,
  TError,
  UpdateTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTelefonoMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateTelefono>>, UpdateTelefonoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateTelefono(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateTelefonoMutationResult = NonNullable<Awaited<ReturnType<typeof updateTelefono>>>;
export type UpdateTelefonoMutationBody = BodyType<Telefono>;
export type UpdateTelefonoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateTelefonoMutationVariables = { id: number; data: BodyType<Telefono> };

/** @summary Update entity in Telefonos */
export const useUpdateTelefono = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateTelefono>>,
      TError,
      UpdateTelefonoMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateTelefono>>,
  TError,
  UpdateTelefonoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Get Persona from Telefonos
 */
export const telefonosGetPersona = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TelefonosGetPersonaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Persona>({ url: `/simaveh/Telefonos(${id})/Persona`, method: 'GET', params, signal });
};

export const getTelefonosGetPersonaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TelefonosGetPersonaParams>,
) => {
  const queryKey = ['simaveh', 'Telefonos(', id, ')', 'Persona', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof telefonosGetPersona>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getTelefonosGetPersonaQueryOptions = <
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TelefonosGetPersonaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getTelefonosGetPersonaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof telefonosGetPersona>>> = ({ signal }) =>
    telefonosGetPersona(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof telefonosGetPersona>>, TError>;
  };
};

export type TelefonosGetPersonaQueryResult = NonNullable<Awaited<ReturnType<typeof telefonosGetPersona>>>;
export type TelefonosGetPersonaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Persona from Telefonos */
export function useTelefonosGetPersona<
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<TelefonosGetPersonaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof telefonosGetPersona>>, TError>;
} {
  const queryOptions = getTelefonosGetPersonaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof telefonosGetPersona>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof telefonosGetPersona>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Telefono.
 */
export const telefonosUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Persona' | 'TipoTelefono'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Telefonos(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getTelefonosUpdateRefMutationKey = () => ['telefonosUpdateRef'] as const;

export const getTelefonosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof telefonosUpdateRef>>,
    TError,
    TelefonosUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof telefonosUpdateRef>>,
  TError,
  TelefonosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getTelefonosUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof telefonosUpdateRef>>,
    TelefonosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return telefonosUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type TelefonosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof telefonosUpdateRef>>>;
export type TelefonosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type TelefonosUpdateRefMutationError = ErrorType<void>;
export type TelefonosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Persona' | 'TipoTelefono';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Telefono. */
export const useTelefonosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof telefonosUpdateRef>>,
      TError,
      TelefonosUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof telefonosUpdateRef>>,
  TError,
  TelefonosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getTelefonosUpdateRefMutationOptions(options), queryClient);
};
