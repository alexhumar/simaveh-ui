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
  EntidadReparadora,
  ErrorResponse,
  ErroresValidacion,
  GetServicioReparadorParams,
  ListServicioReparadorParams,
  Mantenimiento,
  MantenimientoCollectionResponseResponse,
  Moneda,
  ReferenceCreate,
  ReferenceUpdate,
  ServicioReparador,
  ServicioReparadorCollectionResponseResponse,
  ServiciosReparadoresGetEntidadReparadoraParams,
  ServiciosReparadoresGetMonedaMontoManoObraParams,
  ServiciosReparadoresGetVehiculoParams,
  ServiciosReparadoresListMantenimientosParams,
  Vehiculo,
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
 * @summary Get entities from ServiciosReparadores
 */
export const listServicioReparador = (
  params?: ListServicioReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparadorCollectionResponseResponse>(
    { url: `/simaveh/ServiciosReparadores`, method: 'GET', params, signal },
    options,
  );
};

export const getListServicioReparadorQueryKey = (params?: ListServicioReparadorParams) => {
  return [`/simaveh/ServiciosReparadores`, ...(params ? [params] : [])] as const;
};

export const getListServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListServicioReparadorQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listServicioReparador>>> = ({ signal }) =>
    listServicioReparador(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listServicioReparador>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListServicioReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof listServicioReparador>>>;
export type ListServicioReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from ServiciosReparadores */
export function useListServicioReparador<
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListServicioReparadorParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listServicioReparador>>,
          TError,
          Awaited<ReturnType<typeof listServicioReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from ServiciosReparadores */
export function useListServicioReparador<
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listServicioReparador>>,
          TError,
          Awaited<ReturnType<typeof listServicioReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from ServiciosReparadores */
export function useListServicioReparador<
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from ServiciosReparadores */
export function useListServicioReparador<
  TData = Awaited<ReturnType<typeof listServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListServicioReparadorQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to ServiciosReparadores
 */
export const createServicioReparador = (
  servicioReparador: BodyType<ServicioReparador>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparador>(
    {
      url: `/simaveh/ServiciosReparadores`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: servicioReparador,
      signal,
    },
    options,
  );
};

export const getCreateServicioReparadorMutationKey = () => ['createServicioReparador'] as const;

export const getCreateServicioReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createServicioReparador>>,
    TError,
    CreateServicioReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createServicioReparador>>,
  TError,
  CreateServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getCreateServicioReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createServicioReparador>>,
    CreateServicioReparadorMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createServicioReparador(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof createServicioReparador>>>;
export type CreateServicioReparadorMutationBody = BodyType<ServicioReparador>;
export type CreateServicioReparadorMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateServicioReparadorMutationVariables = { data: BodyType<ServicioReparador> };

/** @summary Add new entity to ServiciosReparadores */
export const useCreateServicioReparador = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createServicioReparador>>,
      TError,
      CreateServicioReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createServicioReparador>>,
  TError,
  CreateServicioReparadorMutationVariables,
  TContext
> => {
  return useMutation(getCreateServicioReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from ServiciosReparadores by key
 */
export const getServicioReparador = (
  id: number,
  params?: GetServicioReparadorParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ServicioReparador>(
    { url: `/simaveh/ServiciosReparadores(${id})`, method: 'GET', params, signal },
    options,
  );
};

export const getGetServicioReparadorQueryKey = (id: number, params?: GetServicioReparadorParams) => {
  return [`/simaveh/ServiciosReparadores(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetServicioReparadorQueryOptions = <
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetServicioReparadorQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getServicioReparador>>> = ({ signal }) =>
    getServicioReparador(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getServicioReparador>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetServicioReparadorQueryResult = NonNullable<Awaited<ReturnType<typeof getServicioReparador>>>;
export type GetServicioReparadorQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from ServiciosReparadores by key */
export function useGetServicioReparador<
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetServicioReparadorParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getServicioReparador>>,
          TError,
          Awaited<ReturnType<typeof getServicioReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from ServiciosReparadores by key */
export function useGetServicioReparador<
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getServicioReparador>>,
          TError,
          Awaited<ReturnType<typeof getServicioReparador>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from ServiciosReparadores by key */
export function useGetServicioReparador<
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from ServiciosReparadores by key */
export function useGetServicioReparador<
  TData = Awaited<ReturnType<typeof getServicioReparador>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetServicioReparadorParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getServicioReparador>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetServicioReparadorQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a ServicioReparador existente (todas sus propiedades).
 */
export const replaceServicioReparador = (
  id: number,
  servicioReparador: BodyType<ServicioReparador>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ServiciosReparadores(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: servicioReparador,
      signal,
    },
    options,
  );
};

export const getReplaceServicioReparadorMutationKey = () => ['replaceServicioReparador'] as const;

export const getReplaceServicioReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceServicioReparador>>,
    TError,
    ReplaceServicioReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceServicioReparador>>,
  TError,
  ReplaceServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceServicioReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceServicioReparador>>,
    ReplaceServicioReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceServicioReparador(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof replaceServicioReparador>>>;
export type ReplaceServicioReparadorMutationBody = BodyType<ServicioReparador>;
export type ReplaceServicioReparadorMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceServicioReparadorMutationVariables = { id: number; data: BodyType<ServicioReparador> };

/** @summary Reemplaza un/a ServicioReparador existente (todas sus propiedades). */
export const useReplaceServicioReparador = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceServicioReparador>>,
      TError,
      ReplaceServicioReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceServicioReparador>>,
  TError,
  ReplaceServicioReparadorMutationVariables,
  TContext
> => {
  return useMutation(getReplaceServicioReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from ServiciosReparadores
 */
export const deleteServicioReparador = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/ServiciosReparadores(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteServicioReparadorMutationKey = () => ['deleteServicioReparador'] as const;

export const getDeleteServicioReparadorMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteServicioReparador>>,
    TError,
    DeleteServicioReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteServicioReparador>>,
  TError,
  DeleteServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteServicioReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteServicioReparador>>,
    DeleteServicioReparadorMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteServicioReparador(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof deleteServicioReparador>>>;

export type DeleteServicioReparadorMutationError = ErrorType<void | ErrorResponse>;
export type DeleteServicioReparadorMutationVariables = { id: number };

/** @summary Delete entity from ServiciosReparadores */
export const useDeleteServicioReparador = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteServicioReparador>>,
      TError,
      DeleteServicioReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteServicioReparador>>,
  TError,
  DeleteServicioReparadorMutationVariables,
  TContext
> => {
  return useMutation(getDeleteServicioReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in ServiciosReparadores
 */
export const updateServicioReparador = (
  id: number,
  servicioReparador: BodyType<ServicioReparador>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ServiciosReparadores(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: servicioReparador,
      signal,
    },
    options,
  );
};

export const getUpdateServicioReparadorMutationKey = () => ['updateServicioReparador'] as const;

export const getUpdateServicioReparadorMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateServicioReparador>>,
    TError,
    UpdateServicioReparadorMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateServicioReparador>>,
  TError,
  UpdateServicioReparadorMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateServicioReparadorMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateServicioReparador>>,
    UpdateServicioReparadorMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateServicioReparador(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateServicioReparadorMutationResult = NonNullable<Awaited<ReturnType<typeof updateServicioReparador>>>;
export type UpdateServicioReparadorMutationBody = BodyType<ServicioReparador>;
export type UpdateServicioReparadorMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateServicioReparadorMutationVariables = { id: number; data: BodyType<ServicioReparador> };

/** @summary Update entity in ServiciosReparadores */
export const useUpdateServicioReparador = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateServicioReparador>>,
      TError,
      UpdateServicioReparadorMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateServicioReparador>>,
  TError,
  UpdateServicioReparadorMutationVariables,
  TContext
> => {
  return useMutation(getUpdateServicioReparadorMutationOptions(options), queryClient);
};
/**
 * @summary Get EntidadReparadora from ServiciosReparadores
 */
export const serviciosReparadoresGetEntidadReparadora = (
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<EntidadReparadora>(
    { url: `/simaveh/ServiciosReparadores(${id})/EntidadReparadora`, method: 'GET', params, signal },
    options,
  );
};

export const getServiciosReparadoresGetEntidadReparadoraQueryKey = (
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
) => {
  return [`/simaveh/ServiciosReparadores(${id})/EntidadReparadora`, ...(params ? [params] : [])] as const;
};

export const getServiciosReparadoresGetEntidadReparadoraQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getServiciosReparadoresGetEntidadReparadoraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>> = ({ signal }) =>
    serviciosReparadoresGetEntidadReparadora(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ServiciosReparadoresGetEntidadReparadoraQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>
>;
export type ServiciosReparadoresGetEntidadReparadoraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get EntidadReparadora from ServiciosReparadores */
export function useServiciosReparadoresGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | ServiciosReparadoresGetEntidadReparadoraParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get EntidadReparadora from ServiciosReparadores */
export function useServiciosReparadoresGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
          TError,
          Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get EntidadReparadora from ServiciosReparadores */
export function useServiciosReparadoresGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get EntidadReparadora from ServiciosReparadores */
export function useServiciosReparadoresGetEntidadReparadora<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetEntidadReparadoraParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetEntidadReparadora>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getServiciosReparadoresGetEntidadReparadoraQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Mantenimientos from ServiciosReparadores
 */
export const serviciosReparadoresListMantenimientos = (
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MantenimientoCollectionResponseResponse>(
    { url: `/simaveh/ServiciosReparadores(${id})/Mantenimientos`, method: 'GET', params, signal },
    options,
  );
};

export const getServiciosReparadoresListMantenimientosQueryKey = (
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
) => {
  return [`/simaveh/ServiciosReparadores(${id})/Mantenimientos`, ...(params ? [params] : [])] as const;
};

export const getServiciosReparadoresListMantenimientosQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getServiciosReparadoresListMantenimientosQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>> = ({ signal }) =>
    serviciosReparadoresListMantenimientos(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ServiciosReparadoresListMantenimientosQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>
>;
export type ServiciosReparadoresListMantenimientosQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Mantenimientos from ServiciosReparadores */
export function useServiciosReparadoresListMantenimientos<
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | ServiciosReparadoresListMantenimientosParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
          TError,
          Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Mantenimientos from ServiciosReparadores */
export function useServiciosReparadoresListMantenimientos<
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
          TError,
          Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Mantenimientos from ServiciosReparadores */
export function useServiciosReparadoresListMantenimientos<
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Mantenimientos from ServiciosReparadores */
export function useServiciosReparadoresListMantenimientos<
  TData = Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresListMantenimientosParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresListMantenimientos>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getServiciosReparadoresListMantenimientosQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Crea un elemento de Mantenimientos ya vinculado a este/a ServicioReparador.
 */
export const serviciosReparadoresCreateMantenimientos = (
  id: number,
  mantenimiento: BodyType<Mantenimiento>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Mantenimiento>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/Mantenimientos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: mantenimiento,
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresCreateMantenimientosMutationKey = () =>
  ['serviciosReparadoresCreateMantenimientos'] as const;

export const getServiciosReparadoresCreateMantenimientosMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
    TError,
    ServiciosReparadoresCreateMantenimientosMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
  TError,
  ServiciosReparadoresCreateMantenimientosMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresCreateMantenimientosMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
    ServiciosReparadoresCreateMantenimientosMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return serviciosReparadoresCreateMantenimientos(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresCreateMantenimientosMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>
>;
export type ServiciosReparadoresCreateMantenimientosMutationBody = BodyType<Mantenimiento>;
export type ServiciosReparadoresCreateMantenimientosMutationError = ErrorType<ErroresValidacion | void>;
export type ServiciosReparadoresCreateMantenimientosMutationVariables = { id: number; data: BodyType<Mantenimiento> };

/** @summary Crea un elemento de Mantenimientos ya vinculado a este/a ServicioReparador. */
export const useServiciosReparadoresCreateMantenimientos = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
      TError,
      ServiciosReparadoresCreateMantenimientosMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof serviciosReparadoresCreateMantenimientos>>,
  TError,
  ServiciosReparadoresCreateMantenimientosMutationVariables,
  TContext
> => {
  return useMutation(getServiciosReparadoresCreateMantenimientosMutationOptions(options), queryClient);
};
/**
 * @summary Get MonedaMontoManoObra from ServiciosReparadores
 */
export const serviciosReparadoresGetMonedaMontoManoObra = (
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Moneda>(
    { url: `/simaveh/ServiciosReparadores(${id})/MonedaMontoManoObra`, method: 'GET', params, signal },
    options,
  );
};

export const getServiciosReparadoresGetMonedaMontoManoObraQueryKey = (
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
) => {
  return [`/simaveh/ServiciosReparadores(${id})/MonedaMontoManoObra`, ...(params ? [params] : [])] as const;
};

export const getServiciosReparadoresGetMonedaMontoManoObraQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getServiciosReparadoresGetMonedaMontoManoObraQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>> = ({ signal }) =>
    serviciosReparadoresGetMonedaMontoManoObra(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ServiciosReparadoresGetMonedaMontoManoObraQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>
>;
export type ServiciosReparadoresGetMonedaMontoManoObraQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get MonedaMontoManoObra from ServiciosReparadores */
export function useServiciosReparadoresGetMonedaMontoManoObra<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | ServiciosReparadoresGetMonedaMontoManoObraParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
          TError,
          Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaMontoManoObra from ServiciosReparadores */
export function useServiciosReparadoresGetMonedaMontoManoObra<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
          TError,
          Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaMontoManoObra from ServiciosReparadores */
export function useServiciosReparadoresGetMonedaMontoManoObra<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get MonedaMontoManoObra from ServiciosReparadores */
export function useServiciosReparadoresGetMonedaMontoManoObra<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetMonedaMontoManoObraParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetMonedaMontoManoObra>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getServiciosReparadoresGetMonedaMontoManoObraQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Vehiculo from ServiciosReparadores
 */
export const serviciosReparadoresGetVehiculo = (
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Vehiculo>(
    { url: `/simaveh/ServiciosReparadores(${id})/Vehiculo`, method: 'GET', params, signal },
    options,
  );
};

export const getServiciosReparadoresGetVehiculoQueryKey = (
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
) => {
  return [`/simaveh/ServiciosReparadores(${id})/Vehiculo`, ...(params ? [params] : [])] as const;
};

export const getServiciosReparadoresGetVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getServiciosReparadoresGetVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>> = ({ signal }) =>
    serviciosReparadoresGetVehiculo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ServiciosReparadoresGetVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>
>;
export type ServiciosReparadoresGetVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Vehiculo from ServiciosReparadores */
export function useServiciosReparadoresGetVehiculo<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | ServiciosReparadoresGetVehiculoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
          TError,
          Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Vehiculo from ServiciosReparadores */
export function useServiciosReparadoresGetVehiculo<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
          TError,
          Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Vehiculo from ServiciosReparadores */
export function useServiciosReparadoresGetVehiculo<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Vehiculo from ServiciosReparadores */
export function useServiciosReparadoresGetVehiculo<
  TData = Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: ServiciosReparadoresGetVehiculoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof serviciosReparadoresGetVehiculo>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getServiciosReparadoresGetVehiculoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de ServicioReparador.
 */
export const serviciosReparadoresUpdateRef = (
  id: number,
  navigationProperty: 'EntidadReparadora' | 'MonedaMontoManoObra' | 'Vehiculo',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresUpdateRefMutationKey = () => ['serviciosReparadoresUpdateRef'] as const;

export const getServiciosReparadoresUpdateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
    TError,
    ServiciosReparadoresUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
  TError,
  ServiciosReparadoresUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
    ServiciosReparadoresUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return serviciosReparadoresUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresUpdateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>
>;
export type ServiciosReparadoresUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type ServiciosReparadoresUpdateRefMutationError = ErrorType<void>;
export type ServiciosReparadoresUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'EntidadReparadora' | 'MonedaMontoManoObra' | 'Vehiculo';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de ServicioReparador. */
export const useServiciosReparadoresUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
      TError,
      ServiciosReparadoresUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof serviciosReparadoresUpdateRef>>,
  TError,
  ServiciosReparadoresUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getServiciosReparadoresUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de ServicioReparador.
 */
export const serviciosReparadoresCreateRef = (
  id: number,
  navigationProperty: 'Mantenimientos',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/ServiciosReparadores(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getServiciosReparadoresCreateRefMutationKey = () => ['serviciosReparadoresCreateRef'] as const;

export const getServiciosReparadoresCreateRefMutationOptions = <
  TError = ErrorType<void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
    TError,
    ServiciosReparadoresCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
  TError,
  ServiciosReparadoresCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getServiciosReparadoresCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
    ServiciosReparadoresCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return serviciosReparadoresCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ServiciosReparadoresCreateRefMutationResult = NonNullable<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>
>;
export type ServiciosReparadoresCreateRefMutationBody = BodyType<ReferenceCreate>;
export type ServiciosReparadoresCreateRefMutationError = ErrorType<void>;
export type ServiciosReparadoresCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Mantenimientos';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de ServicioReparador. */
export const useServiciosReparadoresCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
      TError,
      ServiciosReparadoresCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof serviciosReparadoresCreateRef>>,
  TError,
  ServiciosReparadoresCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getServiciosReparadoresCreateRefMutationOptions(options), queryClient);
};
