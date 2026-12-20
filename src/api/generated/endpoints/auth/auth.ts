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

import { toValue, unref } from 'vue';
import type { MaybeRefOrGetter } from 'vue';

import type { Cuenta, ErroresValidacion, RespuestaLogin, SolicitudCambioPassword, SolicitudLogin } from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Inicia sesion y devuelve un token JWT.
 */
export const login = (solicitudLogin: MaybeRefOrGetter<SolicitudLogin>, signal?: AbortSignal) => {
  solicitudLogin = toValue(solicitudLogin);

  return httpClient<RespuestaLogin>({
    url: `/auth/login`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: solicitudLogin,
    signal,
  });
};

export const getLoginMutationKey = () => ['login'] as const;

export const getLoginMutationOptions = <TError = ErrorType<ErroresValidacion>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, LoginMutationVariables, TContext>;
}): UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, LoginMutationVariables, TContext> => {
  const mutationKey = getLoginMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof login>>, LoginMutationVariables> = (props) => {
    const { data } = props ?? {};

    return login(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type LoginMutationResult = NonNullable<Awaited<ReturnType<typeof login>>>;
export type LoginMutationBody = BodyType<SolicitudLogin>;
export type LoginMutationError = ErrorType<ErroresValidacion>;
export type LoginMutationVariables = { data: BodyType<SolicitudLogin> };

/** @summary Inicia sesion y devuelve un token JWT. */
export const useLogin = <TError = ErrorType<ErroresValidacion>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, LoginMutationVariables, TContext>;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof login>>, TError, LoginMutationVariables, TContext> => {
  return useMutation(getLoginMutationOptions(options), queryClient);
};
/**
 * @summary Cuenta de la sesion actual.
 */
export const me = (signal?: AbortSignal) => {
  return httpClient<Cuenta>({ url: `/auth/me`, method: 'GET', signal });
};

export const getMeQueryKey = () => {
  const queryKey = ['auth', 'me'] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof me>>, ErrorType<void>>;
};

export const getMeQueryOptions = <TData = Awaited<ReturnType<typeof me>>, TError = ErrorType<void>>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof me>>, TError, TData>>;
}) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getMeQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof me>>> = ({ signal }) => me(signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<Awaited<ReturnType<typeof me>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof me>>, TError>;
  };
};

export type MeQueryResult = NonNullable<Awaited<ReturnType<typeof me>>>;
export type MeQueryError = ErrorType<void>;

/** @summary Cuenta de la sesion actual. */
export function useMe<TData = Awaited<ReturnType<typeof me>>, TError = ErrorType<void>>(
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof me>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof me>>, TError> } {
  const queryOptions = getMeQueryOptions(options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof me>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof me>>, TError> };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof me>>, TError>;

  return query;
}

/**
 * @summary Cambia la contrasena de la cuenta actual y devuelve un token nuevo (el anterior deja de valer).
 */
export const cambiarPassword = (
  solicitudCambioPassword: MaybeRefOrGetter<SolicitudCambioPassword>,
  signal?: AbortSignal,
) => {
  solicitudCambioPassword = toValue(solicitudCambioPassword);

  return httpClient<RespuestaLogin>({
    url: `/auth/cambiar-password`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: solicitudCambioPassword,
    signal,
  });
};

export const getCambiarPasswordMutationKey = () => ['cambiarPassword'] as const;

export const getCambiarPasswordMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof cambiarPassword>>,
    TError,
    CambiarPasswordMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof cambiarPassword>>,
  TError,
  CambiarPasswordMutationVariables,
  TContext
> => {
  const mutationKey = getCambiarPasswordMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof cambiarPassword>>, CambiarPasswordMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return cambiarPassword(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CambiarPasswordMutationResult = NonNullable<Awaited<ReturnType<typeof cambiarPassword>>>;
export type CambiarPasswordMutationBody = BodyType<SolicitudCambioPassword>;
export type CambiarPasswordMutationError = ErrorType<ErroresValidacion | void>;
export type CambiarPasswordMutationVariables = { data: BodyType<SolicitudCambioPassword> };

/** @summary Cambia la contrasena de la cuenta actual y devuelve un token nuevo (el anterior deja de valer). */
export const useCambiarPassword = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof cambiarPassword>>,
      TError,
      CambiarPasswordMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof cambiarPassword>>,
  TError,
  CambiarPasswordMutationVariables,
  TContext
> => {
  return useMutation(getCambiarPasswordMutationOptions(options), queryClient);
};
