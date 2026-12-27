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
  RespuestaLogin,
  SolicitudCambioPassword,
  SolicitudLogin,
  SolicitudRefresco,
} from '../../model';

import { httpClient } from '../../../http';

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

export const login = (
  solicitudLogin: SolicitudLogin,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RespuestaLogin>(
    {
      url: `/auth/login`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: solicitudLogin,
      signal,
    },
    options,
  );
};

export const getLoginMutationKey = () => ['login'] as const;

export const getLoginMutationOptions = <TError = ErroresValidacion, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<Awaited<ReturnType<typeof login>>, TError, LoginMutationVariables, TContext>;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof login>>, TError, LoginMutationVariables, TContext> => {
  const mutationKey = getLoginMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof login>>, LoginMutationVariables> = (props) => {
    const { data } = props ?? {};

    return login(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type LoginMutationResult = NonNullable<Awaited<ReturnType<typeof login>>>;
export type LoginMutationBody = SolicitudLogin;
export type LoginMutationError = ErroresValidacion;
export type LoginMutationVariables = { data: SolicitudLogin };

/** @summary Inicia sesion: devuelve el token de acceso (JWT) y el de refresco. */
export const injectLogin = <TError = ErroresValidacion, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<Awaited<ReturnType<typeof login>>, TError, LoginMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof login>>, TError, LoginMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const loginMutationOptions = getLoginMutationOptions(http, options);

  return injectMutation(() => loginMutationOptions);
};
export const me = (options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<Cuenta>({ url: `/auth/me`, method: 'GET', signal }, options);
};

export const getMeQueryKey = () => {
  return [`/auth/me`] as const;
};

export const getMeQueryOptions = <TData = Awaited<ReturnType<typeof me>>, TError = void>(
  http: HttpClient,
  options?: {
    query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof me>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMeQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof me>>> = ({ signal }) => me(http, signal);

  return { queryKey, queryFn, ...queryOptions } as CreateQueryOptions<Awaited<ReturnType<typeof me>>, TError, TData>;
};

export type MeQueryResult = NonNullable<Awaited<ReturnType<typeof me>>>;
export type MeQueryError = void;

/** @summary Cuenta de la sesion actual. */
export function injectMe<TData = Awaited<ReturnType<typeof me>>, TError = void>(
  options?:
    | {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof me>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }
    | (() => {
        query?: Partial<CreateQueryOptions<Awaited<ReturnType<typeof me>>, TError, TData>>;
        request?: SecondParameter<typeof httpClient>;
      }),
): CreateQueryResult<TData, TError> {
  const http = inject(HttpClient);

  const query = injectQuery(() => {
    // Resolve options if getter function (for signal reactivity)
    const _options = typeof options === 'function' ? options() : options;
    return getMeQueryOptions(http, _options);
  }) as CreateQueryResult<TData, TError>;

  return query;
}

export const cambiarPassword = (
  solicitudCambioPassword: SolicitudCambioPassword,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RespuestaLogin>(
    {
      url: `/auth/cambiar-password`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: solicitudCambioPassword,
      signal,
    },
    options,
  );
};

export const getCambiarPasswordMutationKey = () => ['cambiarPassword'] as const;

export const getCambiarPasswordMutationOptions = <TError = ErroresValidacion | void, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof cambiarPassword>>,
      TError,
      CambiarPasswordMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<
  Awaited<ReturnType<typeof cambiarPassword>>,
  TError,
  CambiarPasswordMutationVariables,
  TContext
> => {
  const mutationKey = getCambiarPasswordMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof cambiarPassword>>, CambiarPasswordMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return cambiarPassword(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CambiarPasswordMutationResult = NonNullable<Awaited<ReturnType<typeof cambiarPassword>>>;
export type CambiarPasswordMutationBody = SolicitudCambioPassword;
export type CambiarPasswordMutationError = ErroresValidacion | void;
export type CambiarPasswordMutationVariables = { data: SolicitudCambioPassword };

/** @summary Cambia la contrasena de la cuenta actual y devuelve una sesion nueva (los tokens anteriores, de acceso y de refresco, dejan de valer). */
export const injectCambiarPassword = <TError = ErroresValidacion | void, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof cambiarPassword>>,
    TError,
    CambiarPasswordMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<
  Awaited<ReturnType<typeof cambiarPassword>>,
  TError,
  CambiarPasswordMutationVariables,
  TContext
> => {
  const http = inject(HttpClient);
  const cambiarPasswordMutationOptions = getCambiarPasswordMutationOptions(http, options);

  return injectMutation(() => cambiarPasswordMutationOptions);
};
export const refrescar = (
  solicitudRefresco: SolicitudRefresco,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RespuestaLogin>(
    {
      url: `/auth/refrescar`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: solicitudRefresco,
      signal,
    },
    options,
  );
};

export const getRefrescarMutationKey = () => ['refrescar'] as const;

export const getRefrescarMutationOptions = <TError = ErroresValidacion, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof refrescar>>,
      TError,
      RefrescarMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof refrescar>>, TError, RefrescarMutationVariables, TContext> => {
  const mutationKey = getRefrescarMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof refrescar>>, RefrescarMutationVariables> = (props) => {
    const { data } = props ?? {};

    return refrescar(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type RefrescarMutationResult = NonNullable<Awaited<ReturnType<typeof refrescar>>>;
export type RefrescarMutationBody = SolicitudRefresco;
export type RefrescarMutationError = ErroresValidacion;
export type RefrescarMutationVariables = { data: SolicitudRefresco };

/**
 * Cada token de refresco se canjea una sola vez. Presentar uno ya canjeado corta la sesion, salvo apenas despues del canje (dos pestañas a la vez).
 * @summary Renueva la sesion con el token de refresco: devuelve tokens nuevos (el de refresco presentado deja de valer).
 */
export const injectRefrescar = <TError = ErroresValidacion, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<Awaited<ReturnType<typeof refrescar>>, TError, RefrescarMutationVariables, TContext>;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof refrescar>>, TError, RefrescarMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const refrescarMutationOptions = getRefrescarMutationOptions(http, options);

  return injectMutation(() => refrescarMutationOptions);
};
export const cerrarSesion = (
  solicitudRefresco: SolicitudRefresco,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/auth/cerrar-sesion`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: solicitudRefresco,
      signal,
    },
    options,
  );
};

export const getCerrarSesionMutationKey = () => ['cerrarSesion'] as const;

export const getCerrarSesionMutationOptions = <TError = unknown, TContext = unknown>(
  http: HttpClient,
  options?: {
    mutation?: CreateMutationOptions<
      Awaited<ReturnType<typeof cerrarSesion>>,
      TError,
      CerrarSesionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
): CreateMutationOptions<Awaited<ReturnType<typeof cerrarSesion>>, TError, CerrarSesionMutationVariables, TContext> => {
  const mutationKey = getCerrarSesionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof cerrarSesion>>, CerrarSesionMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return cerrarSesion(data, http);
  };

  return { mutationFn, ...mutationOptions };
};

export type CerrarSesionMutationResult = NonNullable<Awaited<ReturnType<typeof cerrarSesion>>>;
export type CerrarSesionMutationBody = SolicitudRefresco;
export type CerrarSesionMutationError = unknown;
export type CerrarSesionMutationVariables = { data: SolicitudRefresco };

/** @summary Cierra la sesion: el token de refresco deja de valer. */
export const injectCerrarSesion = <TError = unknown, TContext = unknown>(options?: {
  mutation?: CreateMutationOptions<
    Awaited<ReturnType<typeof cerrarSesion>>,
    TError,
    CerrarSesionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): CreateMutationResult<Awaited<ReturnType<typeof cerrarSesion>>, TError, CerrarSesionMutationVariables, TContext> => {
  const http = inject(HttpClient);
  const cerrarSesionMutationOptions = getCerrarSesionMutationOptions(http, options);

  return injectMutation(() => cerrarSesionMutationOptions);
};
