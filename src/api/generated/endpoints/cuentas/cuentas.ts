/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { useMutation, useQuery } from '@tanstack/react-query';
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query';

import type {
  Cuenta,
  ErroresValidacion,
  SolicitudAltaCuenta,
  SolicitudModificacionCuenta,
  SolicitudRestablecerPassword,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

const withQueryKey = <T extends object, K>(query: T, queryKey: K): T & { queryKey: K } => {
  const result = { queryKey } as T & { queryKey: K };
  for (const key of Object.keys(query)) {
    // The explicit queryKey always wins, matching the previous
    // `{ ...query, queryKey }` spread where it was set last.
    if (key === 'queryKey') continue;
    Object.defineProperty(result, key, {
      enumerable: true,
      configurable: true,
      get: () => (query as Record<string, unknown>)[key],
    });
  }
  return result;
};

/**
 * @summary Lista las cuentas de acceso.
 */
export const listCuentas = (options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Cuenta[]>({ url: `/auth/cuentas`, method: 'GET', signal }, options);
};

export const getListCuentasQueryKey = () => {
  return [`/auth/cuentas`] as const;
};

export const getListCuentasQueryOptions = <
  TData = Awaited<ReturnType<typeof listCuentas>>,
  TError = ErrorType<void>,
>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>>;
  request?: SecondParameter<typeof httpClient>;
}) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListCuentasQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listCuentas>>> = ({ signal }) =>
    listCuentas(requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listCuentas>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListCuentasQueryResult = NonNullable<Awaited<ReturnType<typeof listCuentas>>>;
export type ListCuentasQueryError = ErrorType<void>;

/** @summary Lista las cuentas de acceso. */
export function useListCuentas<TData = Awaited<ReturnType<typeof listCuentas>>, TError = ErrorType<void>>(
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listCuentas>>,
          TError,
          Awaited<ReturnType<typeof listCuentas>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Lista las cuentas de acceso. */
export function useListCuentas<TData = Awaited<ReturnType<typeof listCuentas>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listCuentas>>,
          TError,
          Awaited<ReturnType<typeof listCuentas>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Lista las cuentas de acceso. */
export function useListCuentas<TData = Awaited<ReturnType<typeof listCuentas>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Lista las cuentas de acceso. */
export function useListCuentas<TData = Awaited<ReturnType<typeof listCuentas>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListCuentasQueryOptions(options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Crea una cuenta de acceso (la contrasena queda marcada para cambiar).
 */
export const createCuenta = (
  solicitudAltaCuenta: BodyType<SolicitudAltaCuenta>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Cuenta>(
    {
      url: `/auth/cuentas`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: solicitudAltaCuenta,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createCuenta>>, TError, CreateCuentaMutationVariables, TContext> => {
  const mutationKey = getCreateCuentaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createCuenta>>, CreateCuentaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createCuenta(data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createCuenta>>, TError, CreateCuentaMutationVariables, TContext> => {
  return useMutation(getCreateCuentaMutationOptions(options), queryClient);
};
/**
 * @summary Obtiene una cuenta.
 */
export const getCuenta = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Cuenta>({ url: `/auth/cuentas/${id}`, method: 'GET', signal }, options);
};

export const getGetCuentaQueryKey = (id: number) => {
  return [`/auth/cuentas/${id}`] as const;
};

export const getGetCuentaQueryOptions = <TData = Awaited<ReturnType<typeof getCuenta>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetCuentaQueryKey(id);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getCuenta>>> = ({ signal }) =>
    getCuenta(id, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getCuenta>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetCuentaQueryResult = NonNullable<Awaited<ReturnType<typeof getCuenta>>>;
export type GetCuentaQueryError = ErrorType<void>;

/** @summary Obtiene una cuenta. */
export function useGetCuenta<TData = Awaited<ReturnType<typeof getCuenta>>, TError = ErrorType<void>>(
  id: number,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getCuenta>>, TError, Awaited<ReturnType<typeof getCuenta>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Obtiene una cuenta. */
export function useGetCuenta<TData = Awaited<ReturnType<typeof getCuenta>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getCuenta>>,
          TError,
          Awaited<ReturnType<typeof getCuenta>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Obtiene una cuenta. */
export function useGetCuenta<TData = Awaited<ReturnType<typeof getCuenta>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Obtiene una cuenta. */
export function useGetCuenta<TData = Awaited<ReturnType<typeof getCuenta>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetCuentaQueryOptions(id, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Modifica email, rol, bloqueo y Usuario vinculado.
 */
export const updateCuenta = (
  id: number,
  solicitudModificacionCuenta: BodyType<SolicitudModificacionCuenta>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Cuenta>(
    {
      url: `/auth/cuentas/${id}`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: solicitudModificacionCuenta,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updateCuenta>>, TError, UpdateCuentaMutationVariables, TContext> => {
  const mutationKey = getUpdateCuentaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateCuenta>>, UpdateCuentaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateCuenta(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateCuenta>>, TError, UpdateCuentaMutationVariables, TContext> => {
  return useMutation(getUpdateCuentaMutationOptions(options), queryClient);
};
/**
 * @summary Borra una cuenta (no la propia ni el ultimo administrador activo).
 */
export const deleteCuenta = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/auth/cuentas/${id}`, method: 'DELETE', signal }, options);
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteCuenta>>, TError, DeleteCuentaMutationVariables, TContext> => {
  const mutationKey = getDeleteCuentaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteCuenta>>, DeleteCuentaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteCuenta(id, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteCuenta>>, TError, DeleteCuentaMutationVariables, TContext> => {
  return useMutation(getDeleteCuentaMutationOptions(options), queryClient);
};
/**
 * @summary Restablece la contrasena de una cuenta (queda marcada para cambiar).
 */
export const restablecerPassword = (
  id: number,
  solicitudRestablecerPassword: BodyType<SolicitudRestablecerPassword>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/auth/cuentas/${id}/password`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: solicitudRestablecerPassword,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof restablecerPassword>>,
  TError,
  RestablecerPasswordMutationVariables,
  TContext
> => {
  const mutationKey = getRestablecerPasswordMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof restablecerPassword>>,
    RestablecerPasswordMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return restablecerPassword(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof restablecerPassword>>,
  TError,
  RestablecerPasswordMutationVariables,
  TContext
> => {
  return useMutation(getRestablecerPasswordMutationOptions(options), queryClient);
};
