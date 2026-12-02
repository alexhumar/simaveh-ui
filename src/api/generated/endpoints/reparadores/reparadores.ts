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
 * @summary Get entities from Reparadores
 */
export const listReparador = (
  params?: ListReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ReparadorCollectionResponseResponse>(
    { url: `/simaveh/Reparadores`, method: 'GET', params, signal },
    options,
  );
};

export const getListReparadorQueryKey = (params?: ListReparadorParams) => {
  return [`/simaveh/Reparadores`, ...(params ? [params] : [])] as const;
};

export const getListReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListReparadorQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listReparador>>> = ({ signal }) =>
    listReparador(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listReparador>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof listReparador>>>;
export type ListReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Reparadores */
export function useListReparador<
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListReparadorParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listReparador>>,
          TError,
          Awaited<ReturnType<typeof listReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Reparadores */
export function useListReparador<
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listReparador>>,
          TError,
          Awaited<ReturnType<typeof listReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Reparadores */
export function useListReparador<
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Reparadores */
export function useListReparador<
  TData = Awaited<ReturnType<typeof listReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListReparadorQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Reparadores
 */
export const createReparador = (
  reparador: BodyType<Reparador>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Reparador>(
    {
      url: `/simaveh/Reparadores`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: reparador,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createReparador>>,
  TError,
  CreateReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getCreateReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createReparador>>, CreateReparadorMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createReparador(data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  params?: GetReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Reparador>({ url: `/simaveh/Reparadores(${id})`, method: 'GET', params, signal }, options);
};

export const getGetReparadorQueryKey = (id: number, params?: GetReparadorParams) => {
  return [`/simaveh/Reparadores(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getReparador>>> = ({ signal }) =>
    getReparador(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getReparador>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof getReparador>>>;
export type GetReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Reparadores by key */
export function useGetReparador<
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetReparadorParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getReparador>>,
          TError,
          Awaited<ReturnType<typeof getReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Reparadores by key */
export function useGetReparador<
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getReparador>>,
          TError,
          Awaited<ReturnType<typeof getReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Reparadores by key */
export function useGetReparador<
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Reparadores by key */
export function useGetReparador<
  TData = Awaited<ReturnType<typeof getReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetReparadorQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Reparador existente (todas sus propiedades).
 */
export const replaceReparador = (
  id: number,
  reparador: BodyType<Reparador>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Reparadores(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: reparador,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceReparador>>,
  TError,
  ReplaceReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceReparador>>,
    ReplaceReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceReparador(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
export const deleteReparador = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Reparadores(${id})`, method: 'DELETE', signal }, options);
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteReparador>>,
  TError,
  DeleteReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteReparador>>, DeleteReparadorMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteReparador(id, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  reparador: BodyType<Reparador>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Reparadores(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: reparador,
      signal,
    },
    options,
  );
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
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateReparador>>,
  TError,
  UpdateReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateReparador>>, UpdateReparadorMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateReparador(id, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadoraCollectionResponseResponse>(
    { url: `/simaveh/Reparadores(${id})/EntidadesReparadoras`, method: 'GET', params, signal },
    options,
  );
};

export const getReparadoresListEntidadesReparadorasQueryKey = (
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
) => {
  return [`/simaveh/Reparadores(${id})/EntidadesReparadoras`, ...(params ? [params] : [])] as const;
};

export const getReparadoresListEntidadesReparadorasQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getReparadoresListEntidadesReparadorasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>> = ({ signal }) =>
    reparadoresListEntidadesReparadoras(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  id: number,
  params: undefined | ReparadoresListEntidadesReparadorasParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
          TError,
          Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get EntidadesReparadoras from Reparadores */
export function useReparadoresListEntidadesReparadoras<
  TData = Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
          TError,
          Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get EntidadesReparadoras from Reparadores */
export function useReparadoresListEntidadesReparadoras<
  TData = Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get EntidadesReparadoras from Reparadores */
export function useReparadoresListEntidadesReparadoras<
  TData = Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresListEntidadesReparadorasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListEntidadesReparadoras>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getReparadoresListEntidadesReparadorasQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Telefonos from Reparadores
 */
export const reparadoresListTelefonos = (
  id: number,
  params?: ReparadoresListTelefonosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TelefonoCollectionResponseResponse>(
    { url: `/simaveh/Reparadores(${id})/Telefonos`, method: 'GET', params, signal },
    options,
  );
};

export const getReparadoresListTelefonosQueryKey = (id: number, params?: ReparadoresListTelefonosParams) => {
  return [`/simaveh/Reparadores(${id})/Telefonos`, ...(params ? [params] : [])] as const;
};

export const getReparadoresListTelefonosQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresListTelefonosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getReparadoresListTelefonosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresListTelefonos>>> = ({ signal }) =>
    reparadoresListTelefonos(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof reparadoresListTelefonos>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ReparadoresListTelefonosQueryResult = NonNullable<Awaited<ReturnType<typeof reparadoresListTelefonos>>>;
export type ReparadoresListTelefonosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Telefonos from Reparadores */
export function useReparadoresListTelefonos<
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | ReparadoresListTelefonosParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof reparadoresListTelefonos>>,
          TError,
          Awaited<ReturnType<typeof reparadoresListTelefonos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Telefonos from Reparadores */
export function useReparadoresListTelefonos<
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresListTelefonosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof reparadoresListTelefonos>>,
          TError,
          Awaited<ReturnType<typeof reparadoresListTelefonos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Telefonos from Reparadores */
export function useReparadoresListTelefonos<
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresListTelefonosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Telefonos from Reparadores */
export function useReparadoresListTelefonos<
  TData = Awaited<ReturnType<typeof reparadoresListTelefonos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresListTelefonosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresListTelefonos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getReparadoresListTelefonosQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get TipoDocumento from Reparadores
 */
export const reparadoresGetTipoDocumento = (
  id: number,
  params?: ReparadoresGetTipoDocumentoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TipoDocumento>(
    { url: `/simaveh/Reparadores(${id})/TipoDocumento`, method: 'GET', params, signal },
    options,
  );
};

export const getReparadoresGetTipoDocumentoQueryKey = (id: number, params?: ReparadoresGetTipoDocumentoParams) => {
  return [`/simaveh/Reparadores(${id})/TipoDocumento`, ...(params ? [params] : [])] as const;
};

export const getReparadoresGetTipoDocumentoQueryOptions = <
  TData = Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresGetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getReparadoresGetTipoDocumentoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>> = ({ signal }) =>
    reparadoresGetTipoDocumento(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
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
  id: number,
  params: undefined | ReparadoresGetTipoDocumentoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
          TError,
          Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoDocumento from Reparadores */
export function useReparadoresGetTipoDocumento<
  TData = Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresGetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
          TError,
          Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoDocumento from Reparadores */
export function useReparadoresGetTipoDocumento<
  TData = Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresGetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TipoDocumento from Reparadores */
export function useReparadoresGetTipoDocumento<
  TData = Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ReparadoresGetTipoDocumentoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof reparadoresGetTipoDocumento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getReparadoresGetTipoDocumentoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Reparador.
 */
export const reparadoresDeleteRef = (
  id: number,
  navigationProperty: 'EntidadesReparadoras' | 'Telefonos',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/Reparadores(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getReparadoresDeleteRefMutationKey = () => ['reparadoresDeleteRef'] as const;

export const getReparadoresDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof reparadoresDeleteRef>>,
    TError,
    ReparadoresDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof reparadoresDeleteRef>>,
  TError,
  ReparadoresDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresDeleteRef>>,
    ReparadoresDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return reparadoresDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  navigationProperty: 'TipoDocumento',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Reparadores(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getReparadoresUpdateRefMutationKey = () => ['reparadoresUpdateRef'] as const;

export const getReparadoresUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof reparadoresUpdateRef>>,
    TError,
    ReparadoresUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof reparadoresUpdateRef>>,
  TError,
  ReparadoresUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresUpdateRef>>,
    ReparadoresUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return reparadoresUpdateRef(id, navigationProperty, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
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
  id: number,
  navigationProperty: 'EntidadesReparadoras' | 'Telefonos',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Reparadores(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getReparadoresCreateRefMutationKey = () => ['reparadoresCreateRef'] as const;

export const getReparadoresCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof reparadoresCreateRef>>,
    TError,
    ReparadoresCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof reparadoresCreateRef>>,
  TError,
  ReparadoresCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getReparadoresCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof reparadoresCreateRef>>,
    ReparadoresCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return reparadoresCreateRef(id, navigationProperty, data, requestOptions);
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
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof reparadoresCreateRef>>,
  TError,
  ReparadoresCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getReparadoresCreateRefMutationOptions(options), queryClient);
};
