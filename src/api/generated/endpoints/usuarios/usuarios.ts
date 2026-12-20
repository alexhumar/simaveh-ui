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
  GetUsuarioParams,
  ListUsuarioParams,
  ReferenceCreate,
  ReferenceUpdate,
  Telefono,
  TelefonoCollectionResponseResponse,
  TipoDocumento,
  Usuario,
  UsuarioCollectionResponseResponse,
  UsuariosGetTipoDocumentoParams,
  UsuariosListTelefonosParams,
  UsuariosListVehiculosParams,
  VehiculoCollectionResponseResponse,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Usuarios
 */
export const listUsuario = (params?: MaybeRefOrGetter<ListUsuarioParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<UsuarioCollectionResponseResponse>({ url: `/simaveh/Usuarios`, method: 'GET', params, signal });
};

export const getListUsuarioQueryKey = (params?: MaybeRefOrGetter<ListUsuarioParams>) => {
  const queryKey = ['simaveh', 'Usuarios', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listUsuario>>, ErrorType<void | ErrorResponse>>;
};

export const getListUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListUsuarioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListUsuarioQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listUsuario>>> = ({ signal }) => listUsuario(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listUsuario>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listUsuario>>, TError> };
};

export type ListUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof listUsuario>>>;
export type ListUsuarioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Usuarios */
export function useListUsuario<
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListUsuarioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listUsuario>>, TError>;
} {
  const queryOptions = getListUsuarioQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listUsuario>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listUsuario>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Usuarios
 */
export const createUsuario = (usuario: MaybeRefOrGetter<Usuario>, signal?: AbortSignal) => {
  usuario = toValue(usuario);

  return httpClient<Usuario>({
    url: `/simaveh/Usuarios`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: usuario,
    signal,
  });
};

export const getCreateUsuarioMutationKey = () => ['createUsuario'] as const;

export const getCreateUsuarioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createUsuario>>,
    TError,
    CreateUsuarioMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof createUsuario>>, TError, CreateUsuarioMutationVariables, TContext> => {
  const mutationKey = getCreateUsuarioMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createUsuario>>, CreateUsuarioMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createUsuario(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateUsuarioMutationResult = NonNullable<Awaited<ReturnType<typeof createUsuario>>>;
export type CreateUsuarioMutationBody = BodyType<Usuario>;
export type CreateUsuarioMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateUsuarioMutationVariables = { data: BodyType<Usuario> };

/** @summary Add new entity to Usuarios */
export const useCreateUsuario = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createUsuario>>,
      TError,
      CreateUsuarioMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createUsuario>>,
  TError,
  CreateUsuarioMutationVariables,
  TContext
> => {
  return useMutation(getCreateUsuarioMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Usuarios by key
 */
export const getUsuario = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetUsuarioParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Usuario>({ url: `/simaveh/Usuarios(${id})`, method: 'GET', params, signal });
};

export const getGetUsuarioQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetUsuarioParams>) => {
  const queryKey = ['simaveh', 'Usuarios(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getUsuario>>, ErrorType<void | ErrorResponse>>;
};

export const getGetUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof getUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetUsuarioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetUsuarioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getUsuario>>> = ({ signal }) => getUsuario(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getUsuario>>, TError>;
  };
};

export type GetUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof getUsuario>>>;
export type GetUsuarioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Usuarios by key */
export function useGetUsuario<TData = Awaited<ReturnType<typeof getUsuario>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetUsuarioParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getUsuario>>, TError> } {
  const queryOptions = getGetUsuarioQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getUsuario>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getUsuario>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Usuario existente (todas sus propiedades).
 */
export const replaceUsuario = (
  id: MaybeRefOrGetter<number>,
  usuario: MaybeRefOrGetter<Usuario>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  usuario = toValue(usuario);

  return httpClient<void>({
    url: `/simaveh/Usuarios(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: usuario,
    signal,
  });
};

export const getReplaceUsuarioMutationKey = () => ['replaceUsuario'] as const;

export const getReplaceUsuarioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceUsuario>>,
    TError,
    ReplaceUsuarioMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceUsuario>>,
  TError,
  ReplaceUsuarioMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceUsuarioMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceUsuario>>, ReplaceUsuarioMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceUsuario(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceUsuarioMutationResult = NonNullable<Awaited<ReturnType<typeof replaceUsuario>>>;
export type ReplaceUsuarioMutationBody = BodyType<Usuario>;
export type ReplaceUsuarioMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceUsuarioMutationVariables = { id: number; data: BodyType<Usuario> };

/** @summary Reemplaza un/a Usuario existente (todas sus propiedades). */
export const useReplaceUsuario = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceUsuario>>,
      TError,
      ReplaceUsuarioMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceUsuario>>,
  TError,
  ReplaceUsuarioMutationVariables,
  TContext
> => {
  return useMutation(getReplaceUsuarioMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Usuarios
 */
export const deleteUsuario = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Usuarios(${id})`, method: 'DELETE', signal });
};

export const getDeleteUsuarioMutationKey = () => ['deleteUsuario'] as const;

export const getDeleteUsuarioMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteUsuario>>,
    TError,
    DeleteUsuarioMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteUsuario>>, TError, DeleteUsuarioMutationVariables, TContext> => {
  const mutationKey = getDeleteUsuarioMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteUsuario>>, DeleteUsuarioMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteUsuario(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteUsuarioMutationResult = NonNullable<Awaited<ReturnType<typeof deleteUsuario>>>;

export type DeleteUsuarioMutationError = ErrorType<void | ErrorResponse>;
export type DeleteUsuarioMutationVariables = { id: number };

/** @summary Delete entity from Usuarios */
export const useDeleteUsuario = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteUsuario>>,
      TError,
      DeleteUsuarioMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteUsuario>>,
  TError,
  DeleteUsuarioMutationVariables,
  TContext
> => {
  return useMutation(getDeleteUsuarioMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Usuarios
 */
export const updateUsuario = (
  id: MaybeRefOrGetter<number>,
  usuario: MaybeRefOrGetter<Usuario>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  usuario = toValue(usuario);

  return httpClient<void>({
    url: `/simaveh/Usuarios(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: usuario,
    signal,
  });
};

export const getUpdateUsuarioMutationKey = () => ['updateUsuario'] as const;

export const getUpdateUsuarioMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateUsuario>>,
    TError,
    UpdateUsuarioMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof updateUsuario>>, TError, UpdateUsuarioMutationVariables, TContext> => {
  const mutationKey = getUpdateUsuarioMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateUsuario>>, UpdateUsuarioMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateUsuario(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateUsuarioMutationResult = NonNullable<Awaited<ReturnType<typeof updateUsuario>>>;
export type UpdateUsuarioMutationBody = BodyType<Usuario>;
export type UpdateUsuarioMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateUsuarioMutationVariables = { id: number; data: BodyType<Usuario> };

/** @summary Update entity in Usuarios */
export const useUpdateUsuario = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateUsuario>>,
      TError,
      UpdateUsuarioMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateUsuario>>,
  TError,
  UpdateUsuarioMutationVariables,
  TContext
> => {
  return useMutation(getUpdateUsuarioMutationOptions(options), queryClient);
};
/**
 * @summary Get Telefonos from Usuarios
 */
export const usuariosListTelefonos = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosListTelefonosParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TelefonoCollectionResponseResponse>({
    url: `/simaveh/Usuarios(${id})/Telefonos`,
    method: 'GET',
    params,
    signal,
  });
};

export const getUsuariosListTelefonosQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosListTelefonosParams>,
) => {
  const queryKey = ['simaveh', 'Usuarios(', id, ')', 'Telefonos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof usuariosListTelefonos>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getUsuariosListTelefonosQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosListTelefonosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getUsuariosListTelefonosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosListTelefonos>>> = ({ signal }) =>
    usuariosListTelefonos(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosListTelefonos>>, TError>;
  };
};

export type UsuariosListTelefonosQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosListTelefonos>>>;
export type UsuariosListTelefonosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Telefonos from Usuarios */
export function useUsuariosListTelefonos<
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosListTelefonosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosListTelefonos>>, TError>;
} {
  const queryOptions = getUsuariosListTelefonosQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosListTelefonos>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof usuariosListTelefonos>>,
    TError
  >;

  return query;
}

/**
 * @summary Crea un elemento de Telefonos ya vinculado a este/a Usuario.
 */
export const usuariosCreateTelefonos = (
  id: MaybeRefOrGetter<number>,
  telefono: MaybeRefOrGetter<Telefono>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  telefono = toValue(telefono);

  return httpClient<Telefono>({
    url: `/simaveh/Usuarios(${id})/Telefonos`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: telefono,
    signal,
  });
};

export const getUsuariosCreateTelefonosMutationKey = () => ['usuariosCreateTelefonos'] as const;

export const getUsuariosCreateTelefonosMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
    TError,
    UsuariosCreateTelefonosMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
  TError,
  UsuariosCreateTelefonosMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosCreateTelefonosMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
    UsuariosCreateTelefonosMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return usuariosCreateTelefonos(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UsuariosCreateTelefonosMutationResult = NonNullable<Awaited<ReturnType<typeof usuariosCreateTelefonos>>>;
export type UsuariosCreateTelefonosMutationBody = BodyType<Telefono>;
export type UsuariosCreateTelefonosMutationError = ErrorType<ErroresValidacion | void>;
export type UsuariosCreateTelefonosMutationVariables = { id: number; data: BodyType<Telefono> };

/** @summary Crea un elemento de Telefonos ya vinculado a este/a Usuario. */
export const useUsuariosCreateTelefonos = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
      TError,
      UsuariosCreateTelefonosMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
  TError,
  UsuariosCreateTelefonosMutationVariables,
  TContext
> => {
  return useMutation(getUsuariosCreateTelefonosMutationOptions(options), queryClient);
};
/**
 * @summary Get TipoDocumento from Usuarios
 */
export const usuariosGetTipoDocumento = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosGetTipoDocumentoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<TipoDocumento>({ url: `/simaveh/Usuarios(${id})/TipoDocumento`, method: 'GET', params, signal });
};

export const getUsuariosGetTipoDocumentoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosGetTipoDocumentoParams>,
) => {
  const queryKey = ['simaveh', 'Usuarios(', id, ')', 'TipoDocumento', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getUsuariosGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosGetTipoDocumentoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getUsuariosGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>> = ({ signal }) =>
    usuariosGetTipoDocumento(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError>;
  };
};

export type UsuariosGetTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>>;
export type UsuariosGetTipoDocumentoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get TipoDocumento from Usuarios */
export function useUsuariosGetTipoDocumento<
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosGetTipoDocumentoParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError>;
} {
  const queryOptions = getUsuariosGetTipoDocumentoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
    TError
  >;

  return query;
}

/**
 * @summary Get Vehiculos from Usuarios
 */
export const usuariosListVehiculos = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosListVehiculosParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<VehiculoCollectionResponseResponse>({
    url: `/simaveh/Usuarios(${id})/Vehiculos`,
    method: 'GET',
    params,
    signal,
  });
};

export const getUsuariosListVehiculosQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosListVehiculosParams>,
) => {
  const queryKey = ['simaveh', 'Usuarios(', id, ')', 'Vehiculos', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof usuariosListVehiculos>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getUsuariosListVehiculosQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosListVehiculosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getUsuariosListVehiculosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosListVehiculos>>> = ({ signal }) =>
    usuariosListVehiculos(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosListVehiculos>>, TError>;
  };
};

export type UsuariosListVehiculosQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosListVehiculos>>>;
export type UsuariosListVehiculosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Vehiculos from Usuarios */
export function useUsuariosListVehiculos<
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<UsuariosListVehiculosParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosListVehiculos>>, TError>;
} {
  const queryOptions = getUsuariosListVehiculosQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof usuariosListVehiculos>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof usuariosListVehiculos>>,
    TError
  >;

  return query;
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Usuario.
 */
export const usuariosUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'TipoDocumento'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/Usuarios(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getUsuariosUpdateRefMutationKey = () => ['usuariosUpdateRef'] as const;

export const getUsuariosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof usuariosUpdateRef>>,
    TError,
    UsuariosUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof usuariosUpdateRef>>,
  TError,
  UsuariosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosUpdateRef>>,
    UsuariosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return usuariosUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UsuariosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof usuariosUpdateRef>>>;
export type UsuariosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type UsuariosUpdateRefMutationError = ErrorType<void>;
export type UsuariosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'TipoDocumento';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Usuario. */
export const useUsuariosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof usuariosUpdateRef>>,
      TError,
      UsuariosUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof usuariosUpdateRef>>,
  TError,
  UsuariosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getUsuariosUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Usuario.
 */
export const usuariosCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Telefonos' | 'Vehiculos'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Usuarios(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getUsuariosCreateRefMutationKey = () => ['usuariosCreateRef'] as const;

export const getUsuariosCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof usuariosCreateRef>>,
    TError,
    UsuariosCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof usuariosCreateRef>>,
  TError,
  UsuariosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosCreateRef>>,
    UsuariosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return usuariosCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UsuariosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof usuariosCreateRef>>>;
export type UsuariosCreateRefMutationBody = BodyType<ReferenceCreate>;
export type UsuariosCreateRefMutationError = ErrorType<void>;
export type UsuariosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Telefonos' | 'Vehiculos';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Usuario. */
export const useUsuariosCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof usuariosCreateRef>>,
      TError,
      UsuariosCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof usuariosCreateRef>>,
  TError,
  UsuariosCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getUsuariosCreateRefMutationOptions(options), queryClient);
};
