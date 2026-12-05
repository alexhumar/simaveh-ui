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
  GetPiezaParams,
  ListPiezaParams,
  Pieza,
  PiezaCollectionResponseResponse,
  ReferenceUpdate,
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
 * @summary Get entities from Piezas
 */
export const listPieza = (
  params?: ListPiezaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PiezaCollectionResponseResponse>(
    { url: `/simaveh/Piezas`, method: 'GET', params, signal },
    options,
  );
};

export const getListPiezaQueryKey = (params?: ListPiezaParams) => {
  return [`/simaveh/Piezas`, ...(params ? [params] : [])] as const;
};

export const getListPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof listPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListPiezaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPieza>>> = ({ signal }) =>
    listPieza(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPieza>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof listPieza>>>;
export type ListPiezaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Piezas */
export function useListPieza<TData = Awaited<ReturnType<typeof listPieza>>, TError = ErrorType<void | ErrorResponse>>(
  params: undefined | ListPiezaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof listPieza>>, TError, Awaited<ReturnType<typeof listPieza>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Piezas */
export function useListPieza<TData = Awaited<ReturnType<typeof listPieza>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listPieza>>,
          TError,
          Awaited<ReturnType<typeof listPieza>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Piezas */
export function useListPieza<TData = Awaited<ReturnType<typeof listPieza>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Piezas */
export function useListPieza<TData = Awaited<ReturnType<typeof listPieza>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListPiezaQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Piezas
 */
export const createPieza = (
  pieza: BodyType<Pieza>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pieza>(
    { url: `/simaveh/Piezas`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: pieza, signal },
    options,
  );
};

export const getCreatePiezaMutationKey = () => ['createPieza'] as const;

export const getCreatePiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createPieza>>,
    TError,
    CreatePiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createPieza>>, TError, CreatePiezaMutationVariables, TContext> => {
  const mutationKey = getCreatePiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPieza>>, CreatePiezaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createPieza(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof createPieza>>>;
export type CreatePiezaMutationBody = BodyType<Pieza>;
export type CreatePiezaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePiezaMutationVariables = { data: BodyType<Pieza> };

/** @summary Add new entity to Piezas */
export const useCreatePieza = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPieza>>,
      TError,
      CreatePiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createPieza>>, TError, CreatePiezaMutationVariables, TContext> => {
  return useMutation(getCreatePiezaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Piezas by key
 */
export const getPieza = (
  id: number,
  params?: GetPiezaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Pieza>({ url: `/simaveh/Piezas(${id})`, method: 'GET', params, signal }, options);
};

export const getGetPiezaQueryKey = (id: number, params?: GetPiezaParams) => {
  return [`/simaveh/Piezas(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetPiezaQueryOptions = <
  TData = Awaited<ReturnType<typeof getPieza>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetPiezaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPieza>>> = ({ signal }) =>
    getPieza(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getPieza>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetPiezaQueryResult = NonNullable<Awaited<ReturnType<typeof getPieza>>>;
export type GetPiezaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Piezas by key */
export function useGetPieza<TData = Awaited<ReturnType<typeof getPieza>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params: undefined | GetPiezaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getPieza>>, TError, Awaited<ReturnType<typeof getPieza>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Piezas by key */
export function useGetPieza<TData = Awaited<ReturnType<typeof getPieza>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof getPieza>>, TError, Awaited<ReturnType<typeof getPieza>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Piezas by key */
export function useGetPieza<TData = Awaited<ReturnType<typeof getPieza>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Piezas by key */
export function useGetPieza<TData = Awaited<ReturnType<typeof getPieza>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetPiezaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPieza>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetPiezaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Pieza existente (todas sus propiedades).
 */
export const replacePieza = (
  id: number,
  pieza: BodyType<Pieza>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Piezas(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: pieza,
      signal,
    },
    options,
  );
};

export const getReplacePiezaMutationKey = () => ['replacePieza'] as const;

export const getReplacePiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePieza>>,
    TError,
    ReplacePiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof replacePieza>>, TError, ReplacePiezaMutationVariables, TContext> => {
  const mutationKey = getReplacePiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePieza>>, ReplacePiezaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePieza(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof replacePieza>>>;
export type ReplacePiezaMutationBody = BodyType<Pieza>;
export type ReplacePiezaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePiezaMutationVariables = { id: number; data: BodyType<Pieza> };

/** @summary Reemplaza un/a Pieza existente (todas sus propiedades). */
export const useReplacePieza = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePieza>>,
      TError,
      ReplacePiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replacePieza>>, TError, ReplacePiezaMutationVariables, TContext> => {
  return useMutation(getReplacePiezaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Piezas
 */
export const deletePieza = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Piezas(${id})`, method: 'DELETE', signal }, options);
};

export const getDeletePiezaMutationKey = () => ['deletePieza'] as const;

export const getDeletePiezaMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deletePieza>>,
    TError,
    DeletePiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deletePieza>>, TError, DeletePiezaMutationVariables, TContext> => {
  const mutationKey = getDeletePiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePieza>>, DeletePiezaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deletePieza(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof deletePieza>>>;

export type DeletePiezaMutationError = ErrorType<void | ErrorResponse>;
export type DeletePiezaMutationVariables = { id: number };

/** @summary Delete entity from Piezas */
export const useDeletePieza = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePieza>>,
      TError,
      DeletePiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deletePieza>>, TError, DeletePiezaMutationVariables, TContext> => {
  return useMutation(getDeletePiezaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Piezas
 */
export const updatePieza = (
  id: number,
  pieza: BodyType<Pieza>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Piezas(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: pieza,
      signal,
    },
    options,
  );
};

export const getUpdatePiezaMutationKey = () => ['updatePieza'] as const;

export const getUpdatePiezaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updatePieza>>,
    TError,
    UpdatePiezaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updatePieza>>, TError, UpdatePiezaMutationVariables, TContext> => {
  const mutationKey = getUpdatePiezaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePieza>>, UpdatePiezaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updatePieza(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePiezaMutationResult = NonNullable<Awaited<ReturnType<typeof updatePieza>>>;
export type UpdatePiezaMutationBody = BodyType<Pieza>;
export type UpdatePiezaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePiezaMutationVariables = { id: number; data: BodyType<Pieza> };

/** @summary Update entity in Piezas */
export const useUpdatePieza = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePieza>>,
      TError,
      UpdatePiezaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updatePieza>>, TError, UpdatePiezaMutationVariables, TContext> => {
  return useMutation(getUpdatePiezaMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Pieza.
 */
export const piezasUpdateRef = (
  id: number,
  navigationProperty: 'UbicacionPieza',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Piezas(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getPiezasUpdateRefMutationKey = () => ['piezasUpdateRef'] as const;

export const getPiezasUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof piezasUpdateRef>>,
    TError,
    PiezasUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof piezasUpdateRef>>,
  TError,
  PiezasUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPiezasUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof piezasUpdateRef>>, PiezasUpdateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return piezasUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type PiezasUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof piezasUpdateRef>>>;
export type PiezasUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type PiezasUpdateRefMutationError = ErrorType<void>;
export type PiezasUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'UbicacionPieza';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Pieza. */
export const usePiezasUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof piezasUpdateRef>>,
      TError,
      PiezasUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof piezasUpdateRef>>,
  TError,
  PiezasUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getPiezasUpdateRefMutationOptions(options), queryClient);
};
