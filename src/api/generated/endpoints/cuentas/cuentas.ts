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
  Cuenta,
  ErroresValidacion,
  SolicitudAltaCuenta,
  SolicitudModificacionCuenta,
  SolicitudRestablecerPassword,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Lista las cuentas de acceso.
 */
export const listCuentas = (signal?: AbortSignal) => {
  return httpClient<Cuenta[]>({ url: `/auth/cuentas`, method: 'GET', signal });
};

export const getListCuentasQueryKey = () => {
  const queryKey = ['auth', 'cuentas'] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listCuentas>>, ErrorType<void>>;
};

export const getListCuentasQueryOptions = <
  TData = Awaited<ReturnType<typeof listCuentas>>,
  TError = ErrorType<void>,
>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>>;
}) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListCuentasQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listCuentas>>> = ({ signal }) => listCuentas(signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listCuentas>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listCuentas>>, TError> };
};

export type ListCuentasQueryResult = NonNullable<Awaited<ReturnType<typeof listCuentas>>>;
export type ListCuentasQueryError = ErrorType<void>;

/** @summary Lista las cuentas de acceso. */
export function useListCuentas<TData = Awaited<ReturnType<typeof listCuentas>>, TError = ErrorType<void>>(
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listCuentas>>, TError>;
} {
  const queryOptions = getListCuentasQueryOptions(options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listCuentas>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listCuentas>>, TError>;

  return query;
}

/**
 * @summary Crea una cuenta de acceso (la contrasena queda marcada para cambiar).
 */
export const createCuenta = (solicitudAltaCuenta: MaybeRefOrGetter<SolicitudAltaCuenta>, signal?: AbortSignal) => {
  solicitudAltaCuenta = toValue(solicitudAltaCuenta);

  return httpClient<Cuenta>({
    url: `/auth/cuentas`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: solicitudAltaCuenta,
    signal,
  });
};

export const getCreateCuentaMutationKey = () => ['createCuenta'] as const;

export const getCreateCuentaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createCuenta>>,
    TError,
    CreateCuentaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof createCuenta>>, TError, CreateCuentaMutationVariables, TContext> => {
  const mutationKey = getCreateCuentaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createCuenta>>, CreateCuentaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createCuenta(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateCuentaMutationResult = NonNullable<Awaited<ReturnType<typeof createCuenta>>>;
export type CreateCuentaMutationBody = BodyType<SolicitudAltaCuenta>;
export type CreateCuentaMutationError = ErrorType<ErroresValidacion | void>;
export type CreateCuentaMutationVariables = { data: BodyType<SolicitudAltaCuenta> };

/** @summary Crea una cuenta de acceso (la contrasena queda marcada para cambiar). */
export const useCreateCuenta = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createCuenta>>,
      TError,
      CreateCuentaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof createCuenta>>, TError, CreateCuentaMutationVariables, TContext> => {
  return useMutation(getCreateCuentaMutationOptions(options), queryClient);
};
/**
 * @summary Obtiene una cuenta.
 */
export const getCuenta = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<Cuenta>({ url: `/auth/cuentas/${id}`, method: 'GET', signal });
};

export const getGetCuentaQueryKey = (id: MaybeRefOrGetter<number>) => {
  const queryKey = ['auth', 'cuentas', id] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getCuenta>>, ErrorType<void>>;
};

export const getGetCuentaQueryOptions = <TData = Awaited<ReturnType<typeof getCuenta>>, TError = ErrorType<void>>(
  id: MaybeRefOrGetter<number>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetCuentaQueryKey(id);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getCuenta>>> = ({ signal }) => getCuenta(id, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getCuenta>>, TError>;
  };
};

export type GetCuentaQueryResult = NonNullable<Awaited<ReturnType<typeof getCuenta>>>;
export type GetCuentaQueryError = ErrorType<void>;

/** @summary Obtiene una cuenta. */
export function useGetCuenta<TData = Awaited<ReturnType<typeof getCuenta>>, TError = ErrorType<void>>(
  id: MaybeRefOrGetter<number>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getCuenta>>, TError> } {
  const queryOptions = getGetCuentaQueryOptions(id, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getCuenta>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getCuenta>>, TError>;

  return query;
}

/**
 * @summary Modifica email, rol, bloqueo y Usuario vinculado.
 */
export const updateCuenta = (
  id: MaybeRefOrGetter<number>,
  solicitudModificacionCuenta: MaybeRefOrGetter<SolicitudModificacionCuenta>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  solicitudModificacionCuenta = toValue(solicitudModificacionCuenta);

  return httpClient<Cuenta>({
    url: `/auth/cuentas/${id}`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: solicitudModificacionCuenta,
    signal,
  });
};

export const getUpdateCuentaMutationKey = () => ['updateCuenta'] as const;

export const getUpdateCuentaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateCuenta>>,
    TError,
    UpdateCuentaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof updateCuenta>>, TError, UpdateCuentaMutationVariables, TContext> => {
  const mutationKey = getUpdateCuentaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateCuenta>>, UpdateCuentaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateCuenta(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateCuentaMutationResult = NonNullable<Awaited<ReturnType<typeof updateCuenta>>>;
export type UpdateCuentaMutationBody = BodyType<SolicitudModificacionCuenta>;
export type UpdateCuentaMutationError = ErrorType<ErroresValidacion | void>;
export type UpdateCuentaMutationVariables = { id: number; data: BodyType<SolicitudModificacionCuenta> };

/** @summary Modifica email, rol, bloqueo y Usuario vinculado. */
export const useUpdateCuenta = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateCuenta>>,
      TError,
      UpdateCuentaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof updateCuenta>>, TError, UpdateCuentaMutationVariables, TContext> => {
  return useMutation(getUpdateCuentaMutationOptions(options), queryClient);
};
/**
 * @summary Borra una cuenta (no la propia ni el ultimo administrador activo).
 */
export const deleteCuenta = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/auth/cuentas/${id}`, method: 'DELETE', signal });
};

export const getDeleteCuentaMutationKey = () => ['deleteCuenta'] as const;

export const getDeleteCuentaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteCuenta>>,
    TError,
    DeleteCuentaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteCuenta>>, TError, DeleteCuentaMutationVariables, TContext> => {
  const mutationKey = getDeleteCuentaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteCuenta>>, DeleteCuentaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteCuenta(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteCuentaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteCuenta>>>;

export type DeleteCuentaMutationError = ErrorType<ErroresValidacion | void>;
export type DeleteCuentaMutationVariables = { id: number };

/** @summary Borra una cuenta (no la propia ni el ultimo administrador activo). */
export const useDeleteCuenta = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteCuenta>>,
      TError,
      DeleteCuentaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof deleteCuenta>>, TError, DeleteCuentaMutationVariables, TContext> => {
  return useMutation(getDeleteCuentaMutationOptions(options), queryClient);
};
/**
 * @summary Restablece la contrasena de una cuenta (queda marcada para cambiar).
 */
export const restablecerPassword = (
  id: MaybeRefOrGetter<number>,
  solicitudRestablecerPassword: MaybeRefOrGetter<SolicitudRestablecerPassword>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  solicitudRestablecerPassword = toValue(solicitudRestablecerPassword);

  return httpClient<void>({
    url: `/auth/cuentas/${id}/password`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: solicitudRestablecerPassword,
    signal,
  });
};

export const getRestablecerPasswordMutationKey = () => ['restablecerPassword'] as const;

export const getRestablecerPasswordMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof restablecerPassword>>,
    TError,
    RestablecerPasswordMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof restablecerPassword>>,
  TError,
  RestablecerPasswordMutationVariables,
  TContext
> => {
  const mutationKey = getRestablecerPasswordMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof restablecerPassword>>,
    RestablecerPasswordMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return restablecerPassword(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type RestablecerPasswordMutationResult = NonNullable<Awaited<ReturnType<typeof restablecerPassword>>>;
export type RestablecerPasswordMutationBody = BodyType<SolicitudRestablecerPassword>;
export type RestablecerPasswordMutationError = ErrorType<ErroresValidacion | void>;
export type RestablecerPasswordMutationVariables = { id: number; data: BodyType<SolicitudRestablecerPassword> };

/** @summary Restablece la contrasena de una cuenta (queda marcada para cambiar). */
export const useRestablecerPassword = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof restablecerPassword>>,
      TError,
      RestablecerPasswordMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof restablecerPassword>>,
  TError,
  RestablecerPasswordMutationVariables,
  TContext
> => {
  return useMutation(getRestablecerPasswordMutationOptions(options), queryClient);
};
