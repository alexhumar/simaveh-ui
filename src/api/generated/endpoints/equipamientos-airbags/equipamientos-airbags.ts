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
  EquipamientoAirbags,
  EquipamientoAirbagsCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetEquipamientoAirbagsParams,
  ListEquipamientoAirbagsParams,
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
 * @summary Get entities from EquipamientosAirbags
 */
export const listEquipamientoAirbags = (
  params?: ListEquipamientoAirbagsParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EquipamientoAirbagsCollectionResponseResponse>(
    { url: `/simaveh/EquipamientosAirbags`, method: 'GET', params, signal },
    options,
  );
};

export const getListEquipamientoAirbagsQueryKey = (params?: ListEquipamientoAirbagsParams) => {
  return [`/simaveh/EquipamientosAirbags`, ...(params ? [params] : [])] as const;
};

export const getListEquipamientoAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListEquipamientoAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListEquipamientoAirbagsQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listEquipamientoAirbags>>> = ({ signal }) =>
    listEquipamientoAirbags(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listEquipamientoAirbags>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListEquipamientoAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof listEquipamientoAirbags>>>;
export type ListEquipamientoAirbagsQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from EquipamientosAirbags */
export function useListEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListEquipamientoAirbagsParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listEquipamientoAirbags>>,
          TError,
          Awaited<ReturnType<typeof listEquipamientoAirbags>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from EquipamientosAirbags */
export function useListEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListEquipamientoAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listEquipamientoAirbags>>,
          TError,
          Awaited<ReturnType<typeof listEquipamientoAirbags>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from EquipamientosAirbags */
export function useListEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListEquipamientoAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from EquipamientosAirbags */
export function useListEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof listEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListEquipamientoAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listEquipamientoAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListEquipamientoAirbagsQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to EquipamientosAirbags
 */
export const createEquipamientoAirbags = (
  equipamientoAirbags: BodyType<EquipamientoAirbags>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EquipamientoAirbags>(
    {
      url: `/simaveh/EquipamientosAirbags`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: equipamientoAirbags,
      signal,
    },
    options,
  );
};

export const getCreateEquipamientoAirbagsMutationKey = () => ['createEquipamientoAirbags'] as const;

export const getCreateEquipamientoAirbagsMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createEquipamientoAirbags>>,
    TError,
    CreateEquipamientoAirbagsMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>,
  TError,
  CreateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getCreateEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createEquipamientoAirbags>>,
    CreateEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createEquipamientoAirbags(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>
>;
export type CreateEquipamientoAirbagsMutationBody = BodyType<EquipamientoAirbags>;
export type CreateEquipamientoAirbagsMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateEquipamientoAirbagsMutationVariables = { data: BodyType<EquipamientoAirbags> };

/** @summary Add new entity to EquipamientosAirbags */
export const useCreateEquipamientoAirbags = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createEquipamientoAirbags>>,
      TError,
      CreateEquipamientoAirbagsMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createEquipamientoAirbags>>,
  TError,
  CreateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  return useMutation(getCreateEquipamientoAirbagsMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from EquipamientosAirbags by key
 */
export const getEquipamientoAirbags = (
  id: string,
  params?: GetEquipamientoAirbagsParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EquipamientoAirbags>(
    { url: `/simaveh/EquipamientosAirbags('${id}')`, method: 'GET', params, signal },
    options,
  );
};

export const getGetEquipamientoAirbagsQueryKey = (id: string, params?: GetEquipamientoAirbagsParams) => {
  return [`/simaveh/EquipamientosAirbags('${id}')`, ...(params ? [params] : [])] as const;
};

export const getGetEquipamientoAirbagsQueryOptions = <
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetEquipamientoAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetEquipamientoAirbagsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getEquipamientoAirbags>>> = ({ signal }) =>
    getEquipamientoAirbags(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getEquipamientoAirbags>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetEquipamientoAirbagsQueryResult = NonNullable<Awaited<ReturnType<typeof getEquipamientoAirbags>>>;
export type GetEquipamientoAirbagsQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from EquipamientosAirbags by key */
export function useGetEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params: undefined | GetEquipamientoAirbagsParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getEquipamientoAirbags>>,
          TError,
          Awaited<ReturnType<typeof getEquipamientoAirbags>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from EquipamientosAirbags by key */
export function useGetEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetEquipamientoAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getEquipamientoAirbags>>,
          TError,
          Awaited<ReturnType<typeof getEquipamientoAirbags>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from EquipamientosAirbags by key */
export function useGetEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetEquipamientoAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from EquipamientosAirbags by key */
export function useGetEquipamientoAirbags<
  TData = Awaited<ReturnType<typeof getEquipamientoAirbags>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: string,
  params?: GetEquipamientoAirbagsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getEquipamientoAirbags>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetEquipamientoAirbagsQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a EquipamientoAirbags existente (todas sus propiedades).
 */
export const replaceEquipamientoAirbags = (
  id: string,
  equipamientoAirbags: BodyType<EquipamientoAirbags>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EquipamientosAirbags('${id}')`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: equipamientoAirbags,
      signal,
    },
    options,
  );
};

export const getReplaceEquipamientoAirbagsMutationKey = () => ['replaceEquipamientoAirbags'] as const;

export const getReplaceEquipamientoAirbagsMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
    TError,
    ReplaceEquipamientoAirbagsMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
  TError,
  ReplaceEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
    ReplaceEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceEquipamientoAirbags(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>
>;
export type ReplaceEquipamientoAirbagsMutationBody = BodyType<EquipamientoAirbags>;
export type ReplaceEquipamientoAirbagsMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceEquipamientoAirbagsMutationVariables = { id: string; data: BodyType<EquipamientoAirbags> };

/** @summary Reemplaza un/a EquipamientoAirbags existente (todas sus propiedades). */
export const useReplaceEquipamientoAirbags = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
      TError,
      ReplaceEquipamientoAirbagsMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceEquipamientoAirbags>>,
  TError,
  ReplaceEquipamientoAirbagsMutationVariables,
  TContext
> => {
  return useMutation(getReplaceEquipamientoAirbagsMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from EquipamientosAirbags
 */
export const deleteEquipamientoAirbags = (
  id: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/EquipamientosAirbags('${id}')`, method: 'DELETE', signal }, options);
};

export const getDeleteEquipamientoAirbagsMutationKey = () => ['deleteEquipamientoAirbags'] as const;

export const getDeleteEquipamientoAirbagsMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
    TError,
    DeleteEquipamientoAirbagsMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
  TError,
  DeleteEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
    DeleteEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteEquipamientoAirbags(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>
>;

export type DeleteEquipamientoAirbagsMutationError = ErrorType<void | ErrorResponse>;
export type DeleteEquipamientoAirbagsMutationVariables = { id: string };

/** @summary Delete entity from EquipamientosAirbags */
export const useDeleteEquipamientoAirbags = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
      TError,
      DeleteEquipamientoAirbagsMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteEquipamientoAirbags>>,
  TError,
  DeleteEquipamientoAirbagsMutationVariables,
  TContext
> => {
  return useMutation(getDeleteEquipamientoAirbagsMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in EquipamientosAirbags
 */
export const updateEquipamientoAirbags = (
  id: string,
  equipamientoAirbags: BodyType<EquipamientoAirbags>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/EquipamientosAirbags('${id}')`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: equipamientoAirbags,
      signal,
    },
    options,
  );
};

export const getUpdateEquipamientoAirbagsMutationKey = () => ['updateEquipamientoAirbags'] as const;

export const getUpdateEquipamientoAirbagsMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
    TError,
    UpdateEquipamientoAirbagsMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
  TError,
  UpdateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateEquipamientoAirbagsMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
    UpdateEquipamientoAirbagsMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateEquipamientoAirbags(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateEquipamientoAirbagsMutationResult = NonNullable<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>
>;
export type UpdateEquipamientoAirbagsMutationBody = BodyType<EquipamientoAirbags>;
export type UpdateEquipamientoAirbagsMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateEquipamientoAirbagsMutationVariables = { id: string; data: BodyType<EquipamientoAirbags> };

/** @summary Update entity in EquipamientosAirbags */
export const useUpdateEquipamientoAirbags = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
      TError,
      UpdateEquipamientoAirbagsMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateEquipamientoAirbags>>,
  TError,
  UpdateEquipamientoAirbagsMutationVariables,
  TContext
> => {
  return useMutation(getUpdateEquipamientoAirbagsMutationOptions(options), queryClient);
};
