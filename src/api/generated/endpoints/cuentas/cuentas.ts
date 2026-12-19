/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { HttpClient } from '@angular/common/http';

import { inject } from '@angular/core';

import { injectMutation, injectQuery } from '@tanstack/angular-query';
import type {
  CreateMutationOptions,
  CreateMutationResult,
  CreateQueryOptions,
  CreateQueryResult,
  MutationFunction,
  QueryFunction,
} from '@tanstack/angular-query';

import type {
  Cuenta,
  ErroresValidacion,
  SolicitudAltaCuenta,
  SolicitudModificacionCuenta,
  SolicitudRestablecerPassword,
} from '../../model';

import { httpClient } from '../../../http';

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

export const listCuentas = (options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Cuenta[]>({ url: `/auth/cuentas`, method: 'GET', signal }, options);
};

export const getListCuentasQueryKey = () => {
  return [`/auth/cuentas`] as const;
};

export const getListCuentasQueryOptions = <TData = Awaited<ReturnType<typeof listCuentas>>, TError = void>(
  http: HttpClient,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListCuentasQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listCuentas>>> = ({ signal }) => listCuentas(http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof listCuentas>>,
    TError,
    TData
  >;
};

export type ListCuentasQueryResult = NonNullable<Awaited<ReturnType<typeof listCuentas>>>;
export type ListCuentasQueryError = void;

/** @summary Lista las cuentas de acceso. */
export function injectListCuentas<TData = Awaited<ReturnType<typeof listCuentas>>, TError = void>(
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof listCuentas>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getListCuentasQueryOptions(http, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const createCuenta = (
  solicitudAltaCuenta: SolicitudAltaCuenta,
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

export const getCreateCuentaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof createCuenta>>,
      TError,
      CreateCuentaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof createCuenta>>, TError, CreateCuentaMutationVariables, TContext> => {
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

    return createCuenta(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateCuentaMutationResult = NonNullable<Awaited<ReturnType<typeof createCuenta>>>;
export type CreateCuentaMutationBody = SolicitudAltaCuenta;
export type CreateCuentaMutationError = ErroresValidacion | void;
export type CreateCuentaMutationVariables = { data: SolicitudAltaCuenta };

/** @summary Crea una cuenta de acceso (la contrasena queda marcada para cambiar). */
export const injectCreateCuenta = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof createCuenta>>,
    TError,
    CreateCuentaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof createCuenta>>, TError, CreateCuentaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const createCuentaMutationOptions = getCreateCuentaMutationOptions(http, options);

  return injectMutation(() => createCuentaMutationOptions);
};
export const getCuenta = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Cuenta>({ url: `/auth/cuentas/${id}`, method: 'GET', signal }, options);
};

export const getGetCuentaQueryKey = (id: number) => {
  return [`/auth/cuentas/${id}`] as const;
};

export const getGetCuentaQueryOptions = <TData = Awaited<ReturnType<typeof getCuenta>>, TError = void>(
  http: HttpClient,
  id: number,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetCuentaQueryKey(id);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getCuenta>>> = ({ signal }) => getCuenta(id, http, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as CreateQueryOptions<
    Awaited<ReturnType<typeof getCuenta>>,
    TError,
    TData
  >;
};

export type GetCuentaQueryResult = NonNullable<Awaited<ReturnType<typeof getCuenta>>>;
export type GetCuentaQueryError = void;

/** @summary Obtiene una cuenta. */
export function injectGetCuenta<TData = Awaited<ReturnType<typeof getCuenta>>, TError = void>(
  id: number | (() => number),
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof getCuenta>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve params if getter function (for signal reactivity)
    const _id = typeof id === 'function' ? id() : id;
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getGetCuentaQueryOptions(http, _id, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const updateCuenta = (
  id: number,
  solicitudModificacionCuenta: SolicitudModificacionCuenta,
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

export const getUpdateCuentaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof updateCuenta>>,
      TError,
      UpdateCuentaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof updateCuenta>>, TError, UpdateCuentaMutationVariables, TContext> => {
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

    return updateCuenta(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateCuentaMutationResult = NonNullable<Awaited<ReturnType<typeof updateCuenta>>>;
export type UpdateCuentaMutationBody = SolicitudModificacionCuenta;
export type UpdateCuentaMutationError = ErroresValidacion | void;
export type UpdateCuentaMutationVariables = { id: number; data: SolicitudModificacionCuenta };

/** @summary Modifica email, rol, bloqueo y Usuario vinculado. */
export const injectUpdateCuenta = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof updateCuenta>>,
    TError,
    UpdateCuentaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof updateCuenta>>, TError, UpdateCuentaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const updateCuentaMutationOptions = getUpdateCuentaMutationOptions(http, options);

  return injectMutation(() => updateCuentaMutationOptions);
};
export const deleteCuenta = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/auth/cuentas/${id}`, method: 'DELETE', signal }, options);
};

export const getDeleteCuentaMutationKey = () => ['deleteCuenta'] as const;

export const getDeleteCuentaMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof deleteCuenta>>,
      TError,
      DeleteCuentaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof deleteCuenta>>, TError, DeleteCuentaMutationVariables, TContext> => {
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

    return deleteCuenta(id, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteCuentaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteCuenta>>>;

export type DeleteCuentaMutationError = ErroresValidacion | void;
export type DeleteCuentaMutationVariables = { id: number };

/** @summary Borra una cuenta (no la propia ni el ultimo administrador activo). */
export const injectDeleteCuenta = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof deleteCuenta>>,
    TError,
    DeleteCuentaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof deleteCuenta>>, TError, DeleteCuentaMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const deleteCuentaMutationOptions = getDeleteCuentaMutationOptions(http, options);

  return injectMutation(() => deleteCuentaMutationOptions);
};
export const restablecerPassword = (
  id: number,
  solicitudRestablecerPassword: SolicitudRestablecerPassword,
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

export const getRestablecerPasswordMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof restablecerPassword>>,
      TError,
      RestablecerPasswordMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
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

    return restablecerPassword(id, data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type RestablecerPasswordMutationResult = NonNullable<Awaited<ReturnType<typeof restablecerPassword>>>;
export type RestablecerPasswordMutationBody = SolicitudRestablecerPassword;
export type RestablecerPasswordMutationError = ErroresValidacion | void;
export type RestablecerPasswordMutationVariables = { id: number; data: SolicitudRestablecerPassword };

/** @summary Restablece la contrasena de una cuenta (queda marcada para cambiar). */
export const injectRestablecerPassword = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof restablecerPassword>>,
    TError,
    RestablecerPasswordMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof restablecerPassword>>,
  TError,
  RestablecerPasswordMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const restablecerPasswordMutationOptions = getRestablecerPasswordMutationOptions(http, options);

  return injectMutation(() => restablecerPasswordMutationOptions);
};
