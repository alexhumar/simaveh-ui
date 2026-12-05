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
 * @summary Get entities from Usuarios
 */
export const listUsuario = (
  params?: ListUsuarioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<UsuarioCollectionResponseResponse>(
    { url: `/simaveh/Usuarios`, method: 'GET', params, signal },
    options,
  );
};

export const getListUsuarioQueryKey = (params?: ListUsuarioParams) => {
  return [`/simaveh/Usuarios`, ...(params ? [params] : [])] as const;
};

export const getListUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListUsuarioQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listUsuario>>> = ({ signal }) =>
    listUsuario(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listUsuario>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof listUsuario>>>;
export type ListUsuarioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Usuarios */
export function useListUsuario<
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListUsuarioParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listUsuario>>,
          TError,
          Awaited<ReturnType<typeof listUsuario>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Usuarios */
export function useListUsuario<
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listUsuario>>,
          TError,
          Awaited<ReturnType<typeof listUsuario>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Usuarios */
export function useListUsuario<
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Usuarios */
export function useListUsuario<
  TData = Awaited<ReturnType<typeof listUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListUsuarioQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Usuarios
 */
export const createUsuario = (
  usuario: BodyType<Usuario>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Usuario>(
    {
      url: `/simaveh/Usuarios`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: usuario,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createUsuario>>, TError, CreateUsuarioMutationVariables, TContext> => {
  const mutationKey = getCreateUsuarioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createUsuario>>, CreateUsuarioMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createUsuario(data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createUsuario>>, TError, CreateUsuarioMutationVariables, TContext> => {
  return useMutation(getCreateUsuarioMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Usuarios by key
 */
export const getUsuario = (
  id: number,
  params?: GetUsuarioParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Usuario>({ url: `/simaveh/Usuarios(${id})`, method: 'GET', params, signal }, options);
};

export const getGetUsuarioQueryKey = (id: number, params?: GetUsuarioParams) => {
  return [`/simaveh/Usuarios(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetUsuarioQueryOptions = <
  TData = Awaited<ReturnType<typeof getUsuario>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetUsuarioQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getUsuario>>> = ({ signal }) =>
    getUsuario(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getUsuario>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetUsuarioQueryResult = NonNullable<Awaited<ReturnType<typeof getUsuario>>>;
export type GetUsuarioQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Usuarios by key */
export function useGetUsuario<TData = Awaited<ReturnType<typeof getUsuario>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params: undefined | GetUsuarioParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getUsuario>>,
          TError,
          Awaited<ReturnType<typeof getUsuario>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Usuarios by key */
export function useGetUsuario<TData = Awaited<ReturnType<typeof getUsuario>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getUsuario>>,
          TError,
          Awaited<ReturnType<typeof getUsuario>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Usuarios by key */
export function useGetUsuario<TData = Awaited<ReturnType<typeof getUsuario>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Usuarios by key */
export function useGetUsuario<TData = Awaited<ReturnType<typeof getUsuario>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetUsuarioParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getUsuario>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetUsuarioQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Usuario existente (todas sus propiedades).
 */
export const replaceUsuario = (
  id: number,
  usuario: BodyType<Usuario>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Usuarios(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: usuario,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceUsuario>>,
  TError,
  ReplaceUsuarioMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceUsuarioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceUsuario>>, ReplaceUsuarioMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceUsuario(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replaceUsuario>>, TError, ReplaceUsuarioMutationVariables, TContext> => {
  return useMutation(getReplaceUsuarioMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Usuarios
 */
export const deleteUsuario = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Usuarios(${id})`, method: 'DELETE', signal }, options);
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteUsuario>>, TError, DeleteUsuarioMutationVariables, TContext> => {
  const mutationKey = getDeleteUsuarioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteUsuario>>, DeleteUsuarioMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteUsuario(id, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteUsuario>>, TError, DeleteUsuarioMutationVariables, TContext> => {
  return useMutation(getDeleteUsuarioMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Usuarios
 */
export const updateUsuario = (
  id: number,
  usuario: BodyType<Usuario>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Usuarios(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: usuario,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updateUsuario>>, TError, UpdateUsuarioMutationVariables, TContext> => {
  const mutationKey = getUpdateUsuarioMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateUsuario>>, UpdateUsuarioMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateUsuario(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateUsuario>>, TError, UpdateUsuarioMutationVariables, TContext> => {
  return useMutation(getUpdateUsuarioMutationOptions(options), queryClient);
};
/**
 * @summary Get Telefonos from Usuarios
 */
export const usuariosListTelefonos = (
  id: number,
  params?: UsuariosListTelefonosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TelefonoCollectionResponseResponse>(
    { url: `/simaveh/Usuarios(${id})/Telefonos`, method: 'GET', params, signal },
    options,
  );
};

export const getUsuariosListTelefonosQueryKey = (id: number, params?: UsuariosListTelefonosParams) => {
  return [`/simaveh/Usuarios(${id})/Telefonos`, ...(params ? [params] : [])] as const;
};

export const getUsuariosListTelefonosQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosListTelefonosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getUsuariosListTelefonosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosListTelefonos>>> = ({ signal }) =>
    usuariosListTelefonos(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof usuariosListTelefonos>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type UsuariosListTelefonosQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosListTelefonos>>>;
export type UsuariosListTelefonosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Telefonos from Usuarios */
export function useUsuariosListTelefonos<
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | UsuariosListTelefonosParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof usuariosListTelefonos>>,
          TError,
          Awaited<ReturnType<typeof usuariosListTelefonos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Telefonos from Usuarios */
export function useUsuariosListTelefonos<
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosListTelefonosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof usuariosListTelefonos>>,
          TError,
          Awaited<ReturnType<typeof usuariosListTelefonos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Telefonos from Usuarios */
export function useUsuariosListTelefonos<
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosListTelefonosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Telefonos from Usuarios */
export function useUsuariosListTelefonos<
  TData = Awaited<ReturnType<typeof usuariosListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosListTelefonosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListTelefonos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getUsuariosListTelefonosQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Crea un elemento de Telefonos ya vinculado a este/a Usuario.
 */
export const usuariosCreateTelefonos = (
  id: number,
  telefono: BodyType<Telefono>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Telefono>(
    {
      url: `/simaveh/Usuarios(${id})/Telefonos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: telefono,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
  TError,
  UsuariosCreateTelefonosMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosCreateTelefonosMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosCreateTelefonos>>,
    UsuariosCreateTelefonosMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return usuariosCreateTelefonos(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  params?: UsuariosGetTipoDocumentoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumento>(
    { url: `/simaveh/Usuarios(${id})/TipoDocumento`, method: 'GET', params, signal },
    options,
  );
};

export const getUsuariosGetTipoDocumentoQueryKey = (id: number, params?: UsuariosGetTipoDocumentoParams) => {
  return [`/simaveh/Usuarios(${id})/TipoDocumento`, ...(params ? [params] : [])] as const;
};

export const getUsuariosGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosGetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getUsuariosGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>> = ({ signal }) =>
    usuariosGetTipoDocumento(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type UsuariosGetTipoDocumentoQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>>;
export type UsuariosGetTipoDocumentoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get TipoDocumento from Usuarios */
export function useUsuariosGetTipoDocumento<
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | UsuariosGetTipoDocumentoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
          TError,
          Awaited<ReturnType<typeof usuariosGetTipoDocumento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoDocumento from Usuarios */
export function useUsuariosGetTipoDocumento<
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosGetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
          TError,
          Awaited<ReturnType<typeof usuariosGetTipoDocumento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoDocumento from Usuarios */
export function useUsuariosGetTipoDocumento<
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosGetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoDocumento from Usuarios */
export function useUsuariosGetTipoDocumento<
  TData = Awaited<ReturnType<typeof usuariosGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosGetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosGetTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getUsuariosGetTipoDocumentoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Vehiculos from Usuarios
 */
export const usuariosListVehiculos = (
  id: number,
  params?: UsuariosListVehiculosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<VehiculoCollectionResponseResponse>(
    { url: `/simaveh/Usuarios(${id})/Vehiculos`, method: 'GET', params, signal },
    options,
  );
};

export const getUsuariosListVehiculosQueryKey = (id: number, params?: UsuariosListVehiculosParams) => {
  return [`/simaveh/Usuarios(${id})/Vehiculos`, ...(params ? [params] : [])] as const;
};

export const getUsuariosListVehiculosQueryOptions = <
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosListVehiculosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getUsuariosListVehiculosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof usuariosListVehiculos>>> = ({ signal }) =>
    usuariosListVehiculos(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof usuariosListVehiculos>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type UsuariosListVehiculosQueryResult = NonNullable<Awaited<ReturnType<typeof usuariosListVehiculos>>>;
export type UsuariosListVehiculosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Vehiculos from Usuarios */
export function useUsuariosListVehiculos<
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | UsuariosListVehiculosParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof usuariosListVehiculos>>,
          TError,
          Awaited<ReturnType<typeof usuariosListVehiculos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Vehiculos from Usuarios */
export function useUsuariosListVehiculos<
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosListVehiculosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof usuariosListVehiculos>>,
          TError,
          Awaited<ReturnType<typeof usuariosListVehiculos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Vehiculos from Usuarios */
export function useUsuariosListVehiculos<
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosListVehiculosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Vehiculos from Usuarios */
export function useUsuariosListVehiculos<
  TData = Awaited<ReturnType<typeof usuariosListVehiculos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: UsuariosListVehiculosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof usuariosListVehiculos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getUsuariosListVehiculosQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Usuario.
 */
export const usuariosUpdateRef = (
  id: number,
  navigationProperty: 'TipoDocumento',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Usuarios(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getUsuariosUpdateRefMutationKey = () => ['usuariosUpdateRef'] as const;

export const getUsuariosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof usuariosUpdateRef>>,
    TError,
    UsuariosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof usuariosUpdateRef>>,
  TError,
  UsuariosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosUpdateRef>>,
    UsuariosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return usuariosUpdateRef(id, navigationProperty, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  navigationProperty: 'Telefonos' | 'Vehiculos',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Usuarios(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getUsuariosCreateRefMutationKey = () => ['usuariosCreateRef'] as const;

export const getUsuariosCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof usuariosCreateRef>>,
    TError,
    UsuariosCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof usuariosCreateRef>>,
  TError,
  UsuariosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getUsuariosCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof usuariosCreateRef>>,
    UsuariosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return usuariosCreateRef(id, navigationProperty, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof usuariosCreateRef>>,
  TError,
  UsuariosCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getUsuariosCreateRefMutationOptions(options), queryClient);
};
