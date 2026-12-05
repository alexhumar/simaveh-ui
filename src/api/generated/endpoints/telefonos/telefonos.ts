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
 * @summary Get entities from Telefonos
 */
export const listTelefono = (
  params?: ListTelefonoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TelefonoCollectionResponseResponse>(
    { url: `/simaveh/Telefonos`, method: 'GET', params, signal },
    options,
  );
};

export const getListTelefonoQueryKey = (params?: ListTelefonoParams) => {
  return [`/simaveh/Telefonos`, ...(params ? [params] : [])] as const;
};

export const getListTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListTelefonoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listTelefono>>> = ({ signal }) =>
    listTelefono(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listTelefono>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof listTelefono>>>;
export type ListTelefonoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Telefonos */
export function useListTelefono<
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListTelefonoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTelefono>>,
          TError,
          Awaited<ReturnType<typeof listTelefono>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Telefonos */
export function useListTelefono<
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listTelefono>>,
          TError,
          Awaited<ReturnType<typeof listTelefono>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Telefonos */
export function useListTelefono<
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Telefonos */
export function useListTelefono<
  TData = Awaited<ReturnType<typeof listTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListTelefonoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Telefonos
 */
export const createTelefono = (
  telefono: BodyType<Telefono>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Telefono>(
    {
      url: `/simaveh/Telefonos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: telefono,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createTelefono>>,
  TError,
  CreateTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createTelefono>>, CreateTelefonoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createTelefono(data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createTelefono>>, TError, CreateTelefonoMutationVariables, TContext> => {
  return useMutation(getCreateTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Telefonos by key
 */
export const getTelefono = (
  id: number,
  params?: GetTelefonoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Telefono>({ url: `/simaveh/Telefonos(${id})`, method: 'GET', params, signal }, options);
};

export const getGetTelefonoQueryKey = (id: number, params?: GetTelefonoParams) => {
  return [`/simaveh/Telefonos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetTelefonoQueryOptions = <
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetTelefonoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getTelefono>>> = ({ signal }) =>
    getTelefono(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getTelefono>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetTelefonoQueryResult = NonNullable<Awaited<ReturnType<typeof getTelefono>>>;
export type GetTelefonoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Telefonos by key */
export function useGetTelefono<
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetTelefonoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTelefono>>,
          TError,
          Awaited<ReturnType<typeof getTelefono>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Telefonos by key */
export function useGetTelefono<
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getTelefono>>,
          TError,
          Awaited<ReturnType<typeof getTelefono>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Telefonos by key */
export function useGetTelefono<
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Telefonos by key */
export function useGetTelefono<
  TData = Awaited<ReturnType<typeof getTelefono>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetTelefonoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getTelefono>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetTelefonoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Telefono existente (todas sus propiedades).
 */
export const replaceTelefono = (
  id: number,
  telefono: BodyType<Telefono>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Telefonos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: telefono,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceTelefono>>,
  TError,
  ReplaceTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceTelefono>>, ReplaceTelefonoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceTelefono(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
export const deleteTelefono = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Telefonos(${id})`, method: 'DELETE', signal }, options);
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteTelefono>>,
  TError,
  DeleteTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteTelefono>>, DeleteTelefonoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteTelefono(id, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteTelefono>>, TError, DeleteTelefonoMutationVariables, TContext> => {
  return useMutation(getDeleteTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Telefonos
 */
export const updateTelefono = (
  id: number,
  telefono: BodyType<Telefono>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Telefonos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: telefono,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateTelefono>>,
  TError,
  UpdateTelefonoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateTelefonoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateTelefono>>, UpdateTelefonoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateTelefono(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateTelefono>>, TError, UpdateTelefonoMutationVariables, TContext> => {
  return useMutation(getUpdateTelefonoMutationOptions(options), queryClient);
};
/**
 * @summary Get Persona from Telefonos
 */
export const telefonosGetPersona = (
  id: number,
  params?: TelefonosGetPersonaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Persona>({ url: `/simaveh/Telefonos(${id})/Persona`, method: 'GET', params, signal }, options);
};

export const getTelefonosGetPersonaQueryKey = (id: number, params?: TelefonosGetPersonaParams) => {
  return [`/simaveh/Telefonos(${id})/Persona`, ...(params ? [params] : [])] as const;
};

export const getTelefonosGetPersonaQueryOptions = <
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TelefonosGetPersonaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getTelefonosGetPersonaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof telefonosGetPersona>>> = ({ signal }) =>
    telefonosGetPersona(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof telefonosGetPersona>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type TelefonosGetPersonaQueryResult = NonNullable<Awaited<ReturnType<typeof telefonosGetPersona>>>;
export type TelefonosGetPersonaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Persona from Telefonos */
export function useTelefonosGetPersona<
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | TelefonosGetPersonaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof telefonosGetPersona>>,
          TError,
          Awaited<ReturnType<typeof telefonosGetPersona>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Persona from Telefonos */
export function useTelefonosGetPersona<
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TelefonosGetPersonaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof telefonosGetPersona>>,
          TError,
          Awaited<ReturnType<typeof telefonosGetPersona>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Persona from Telefonos */
export function useTelefonosGetPersona<
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TelefonosGetPersonaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Persona from Telefonos */
export function useTelefonosGetPersona<
  TData = Awaited<ReturnType<typeof telefonosGetPersona>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: TelefonosGetPersonaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof telefonosGetPersona>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getTelefonosGetPersonaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Telefono.
 */
export const telefonosUpdateRef = (
  id: number,
  navigationProperty: 'Persona' | 'TipoTelefono',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Telefonos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getTelefonosUpdateRefMutationKey = () => ['telefonosUpdateRef'] as const;

export const getTelefonosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof telefonosUpdateRef>>,
    TError,
    TelefonosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof telefonosUpdateRef>>,
  TError,
  TelefonosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getTelefonosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof telefonosUpdateRef>>,
    TelefonosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return telefonosUpdateRef(id, navigationProperty, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof telefonosUpdateRef>>,
  TError,
  TelefonosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getTelefonosUpdateRefMutationOptions(options), queryClient);
};
