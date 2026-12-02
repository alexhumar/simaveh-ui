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
  GetRepuestoParams,
  KitCollectionResponseResponse,
  ListRepuestoParams,
  Marca,
  ModeloVehiculoCollectionResponseResponse,
  PeriodicidadMantenimientoCollectionResponseResponse,
  ReferenceCreate,
  ReferenceUpdate,
  Repuesto,
  RepuestoCollectionResponseResponse,
  RepuestosGetMarcaParams,
  RepuestosGetTargetMantenimientoParams,
  RepuestosListKitsParams,
  RepuestosListPeriodicidadesMantenimientoParams,
  RepuestosListRecomendacionesModeloVehiculoParams,
  TargetMantenimiento,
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
 * @summary Get entities from Repuestos
 */
export const listRepuesto = (
  params?: ListRepuestoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<RepuestoCollectionResponseResponse>(
    { url: `/simaveh/Repuestos`, method: 'GET', params, signal },
    options,
  );
};

export const getListRepuestoQueryKey = (params?: ListRepuestoParams) => {
  return [`/simaveh/Repuestos`, ...(params ? [params] : [])] as const;
};

export const getListRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListRepuestoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listRepuesto>>> = ({ signal }) =>
    listRepuesto(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listRepuesto>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListRepuestoQueryResult = NonNullable<Awaited<ReturnType<typeof listRepuesto>>>;
export type ListRepuestoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Repuestos */
export function useListRepuesto<
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListRepuestoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listRepuesto>>,
          TError,
          Awaited<ReturnType<typeof listRepuesto>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Repuestos */
export function useListRepuesto<
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listRepuesto>>,
          TError,
          Awaited<ReturnType<typeof listRepuesto>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Repuestos */
export function useListRepuesto<
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Repuestos */
export function useListRepuesto<
  TData = Awaited<ReturnType<typeof listRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListRepuestoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Repuestos
 */
export const createRepuesto = (
  repuesto: BodyType<Repuesto>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Repuesto>(
    {
      url: `/simaveh/Repuestos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: repuesto,
      signal,
    },
    options,
  );
};

export const getCreateRepuestoMutationKey = () => ['createRepuesto'] as const;

export const getCreateRepuestoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createRepuesto>>,
    TError,
    CreateRepuestoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createRepuesto>>,
  TError,
  CreateRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateRepuestoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createRepuesto>>, CreateRepuestoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createRepuesto(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof createRepuesto>>>;
export type CreateRepuestoMutationBody = BodyType<Repuesto>;
export type CreateRepuestoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateRepuestoMutationVariables = { data: BodyType<Repuesto> };

/** @summary Add new entity to Repuestos */
export const useCreateRepuesto = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createRepuesto>>,
      TError,
      CreateRepuestoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createRepuesto>>, TError, CreateRepuestoMutationVariables, TContext> => {
  return useMutation(getCreateRepuestoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Repuestos by key
 */
export const getRepuesto = (
  id: number,
  params?: GetRepuestoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Repuesto>({ url: `/simaveh/Repuestos(${id})`, method: 'GET', params, signal }, options);
};

export const getGetRepuestoQueryKey = (id: number, params?: GetRepuestoParams) => {
  return [`/simaveh/Repuestos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetRepuestoQueryOptions = <
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetRepuestoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getRepuesto>>> = ({ signal }) =>
    getRepuesto(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getRepuesto>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetRepuestoQueryResult = NonNullable<Awaited<ReturnType<typeof getRepuesto>>>;
export type GetRepuestoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Repuestos by key */
export function useGetRepuesto<
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetRepuestoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getRepuesto>>,
          TError,
          Awaited<ReturnType<typeof getRepuesto>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Repuestos by key */
export function useGetRepuesto<
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getRepuesto>>,
          TError,
          Awaited<ReturnType<typeof getRepuesto>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Repuestos by key */
export function useGetRepuesto<
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Repuestos by key */
export function useGetRepuesto<
  TData = Awaited<ReturnType<typeof getRepuesto>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetRepuestoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getRepuesto>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetRepuestoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Repuesto existente (todas sus propiedades).
 */
export const replaceRepuesto = (
  id: number,
  repuesto: BodyType<Repuesto>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Repuestos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: repuesto,
      signal,
    },
    options,
  );
};

export const getReplaceRepuestoMutationKey = () => ['replaceRepuesto'] as const;

export const getReplaceRepuestoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceRepuesto>>,
    TError,
    ReplaceRepuestoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceRepuesto>>,
  TError,
  ReplaceRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceRepuestoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceRepuesto>>, ReplaceRepuestoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceRepuesto(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceRepuesto>>>;
export type ReplaceRepuestoMutationBody = BodyType<Repuesto>;
export type ReplaceRepuestoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceRepuestoMutationVariables = { id: number; data: BodyType<Repuesto> };

/** @summary Reemplaza un/a Repuesto existente (todas sus propiedades). */
export const useReplaceRepuesto = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceRepuesto>>,
      TError,
      ReplaceRepuestoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceRepuesto>>,
  TError,
  ReplaceRepuestoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceRepuestoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Repuestos
 */
export const deleteRepuesto = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Repuestos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteRepuestoMutationKey = () => ['deleteRepuesto'] as const;

export const getDeleteRepuestoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteRepuesto>>,
    TError,
    DeleteRepuestoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteRepuesto>>,
  TError,
  DeleteRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteRepuestoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteRepuesto>>, DeleteRepuestoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteRepuesto(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteRepuesto>>>;

export type DeleteRepuestoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteRepuestoMutationVariables = { id: number };

/** @summary Delete entity from Repuestos */
export const useDeleteRepuesto = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteRepuesto>>,
      TError,
      DeleteRepuestoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteRepuesto>>, TError, DeleteRepuestoMutationVariables, TContext> => {
  return useMutation(getDeleteRepuestoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Repuestos
 */
export const updateRepuesto = (
  id: number,
  repuesto: BodyType<Repuesto>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Repuestos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: repuesto,
      signal,
    },
    options,
  );
};

export const getUpdateRepuestoMutationKey = () => ['updateRepuesto'] as const;

export const getUpdateRepuestoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateRepuesto>>,
    TError,
    UpdateRepuestoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateRepuesto>>,
  TError,
  UpdateRepuestoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateRepuestoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateRepuesto>>, UpdateRepuestoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateRepuesto(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateRepuestoMutationResult = NonNullable<Awaited<ReturnType<typeof updateRepuesto>>>;
export type UpdateRepuestoMutationBody = BodyType<Repuesto>;
export type UpdateRepuestoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateRepuestoMutationVariables = { id: number; data: BodyType<Repuesto> };

/** @summary Update entity in Repuestos */
export const useUpdateRepuesto = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateRepuesto>>,
      TError,
      UpdateRepuestoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateRepuesto>>, TError, UpdateRepuestoMutationVariables, TContext> => {
  return useMutation(getUpdateRepuestoMutationOptions(options), queryClient);
};
/**
 * @summary Get Kits from Repuestos
 */
export const repuestosListKits = (
  id: number,
  params?: RepuestosListKitsParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<KitCollectionResponseResponse>(
    { url: `/simaveh/Repuestos(${id})/Kits`, method: 'GET', params, signal },
    options,
  );
};

export const getRepuestosListKitsQueryKey = (id: number, params?: RepuestosListKitsParams) => {
  return [`/simaveh/Repuestos(${id})/Kits`, ...(params ? [params] : [])] as const;
};

export const getRepuestosListKitsQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListKitsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosListKitsQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListKits>>> = ({ signal }) =>
    repuestosListKits(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof repuestosListKits>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type RepuestosListKitsQueryResult = NonNullable<Awaited<ReturnType<typeof repuestosListKits>>>;
export type RepuestosListKitsQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Kits from Repuestos */
export function useRepuestosListKits<
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | RepuestosListKitsParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosListKits>>,
          TError,
          Awaited<ReturnType<typeof repuestosListKits>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Kits from Repuestos */
export function useRepuestosListKits<
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListKitsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosListKits>>,
          TError,
          Awaited<ReturnType<typeof repuestosListKits>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Kits from Repuestos */
export function useRepuestosListKits<
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListKitsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Kits from Repuestos */
export function useRepuestosListKits<
  TData = Awaited<ReturnType<typeof repuestosListKits>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListKitsParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosListKits>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getRepuestosListKitsQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get Marca from Repuestos
 */
export const repuestosGetMarca = (
  id: number,
  params?: RepuestosGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>({ url: `/simaveh/Repuestos(${id})/Marca`, method: 'GET', params, signal }, options);
};

export const getRepuestosGetMarcaQueryKey = (id: number, params?: RepuestosGetMarcaParams) => {
  return [`/simaveh/Repuestos(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getRepuestosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosGetMarca>>> = ({ signal }) =>
    repuestosGetMarca(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof repuestosGetMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type RepuestosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof repuestosGetMarca>>>;
export type RepuestosGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from Repuestos */
export function useRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | RepuestosGetMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosGetMarca>>,
          TError,
          Awaited<ReturnType<typeof repuestosGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from Repuestos */
export function useRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosGetMarca>>,
          TError,
          Awaited<ReturnType<typeof repuestosGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from Repuestos */
export function useRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from Repuestos */
export function useRepuestosGetMarca<
  TData = Awaited<ReturnType<typeof repuestosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getRepuestosGetMarcaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get PeriodicidadesMantenimiento from Repuestos
 */
export const repuestosListPeriodicidadesMantenimiento = (
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<PeriodicidadMantenimientoCollectionResponseResponse>(
    { url: `/simaveh/Repuestos(${id})/PeriodicidadesMantenimiento`, method: 'GET', params, signal },
    options,
  );
};

export const getRepuestosListPeriodicidadesMantenimientoQueryKey = (
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
) => {
  return [`/simaveh/Repuestos(${id})/PeriodicidadesMantenimiento`, ...(params ? [params] : [])] as const;
};

export const getRepuestosListPeriodicidadesMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosListPeriodicidadesMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>> = ({ signal }) =>
    repuestosListPeriodicidadesMantenimiento(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type RepuestosListPeriodicidadesMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>
>;
export type RepuestosListPeriodicidadesMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get PeriodicidadesMantenimiento from Repuestos */
export function useRepuestosListPeriodicidadesMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | RepuestosListPeriodicidadesMantenimientoParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get PeriodicidadesMantenimiento from Repuestos */
export function useRepuestosListPeriodicidadesMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get PeriodicidadesMantenimiento from Repuestos */
export function useRepuestosListPeriodicidadesMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get PeriodicidadesMantenimiento from Repuestos */
export function useRepuestosListPeriodicidadesMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListPeriodicidadesMantenimientoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListPeriodicidadesMantenimiento>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getRepuestosListPeriodicidadesMantenimientoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get RecomendacionesModeloVehiculo from Repuestos
 */
export const repuestosListRecomendacionesModeloVehiculo = (
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<ModeloVehiculoCollectionResponseResponse>(
    { url: `/simaveh/Repuestos(${id})/RecomendacionesModeloVehiculo`, method: 'GET', params, signal },
    options,
  );
};

export const getRepuestosListRecomendacionesModeloVehiculoQueryKey = (
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
) => {
  return [`/simaveh/Repuestos(${id})/RecomendacionesModeloVehiculo`, ...(params ? [params] : [])] as const;
};

export const getRepuestosListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>> = ({ signal }) =>
    repuestosListRecomendacionesModeloVehiculo(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type RepuestosListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>
>;
export type RepuestosListRecomendacionesModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RecomendacionesModeloVehiculo from Repuestos */
export function useRepuestosListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | RepuestosListRecomendacionesModeloVehiculoParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from Repuestos */
export function useRepuestosListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
          TError,
          Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from Repuestos */
export function useRepuestosListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get RecomendacionesModeloVehiculo from Repuestos */
export function useRepuestosListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosListRecomendacionesModeloVehiculoParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof repuestosListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getRepuestosListRecomendacionesModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Get TargetMantenimiento from Repuestos
 */
export const repuestosGetTargetMantenimiento = (
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<TargetMantenimiento>(
    { url: `/simaveh/Repuestos(${id})/TargetMantenimiento`, method: 'GET', params, signal },
    options,
  );
};

export const getRepuestosGetTargetMantenimientoQueryKey = (
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
) => {
  return [`/simaveh/Repuestos(${id})/TargetMantenimiento`, ...(params ? [params] : [])] as const;
};

export const getRepuestosGetTargetMantenimientoQueryOptions = <
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getRepuestosGetTargetMantenimientoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>> = ({ signal }) =>
    repuestosGetTargetMantenimiento(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type RepuestosGetTargetMantenimientoQueryResult = NonNullable<
  Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>
>;
export type RepuestosGetTargetMantenimientoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get TargetMantenimiento from Repuestos */
export function useRepuestosGetTargetMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | RepuestosGetTargetMantenimientoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TargetMantenimiento from Repuestos */
export function useRepuestosGetTargetMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
          TError,
          Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TargetMantenimiento from Repuestos */
export function useRepuestosGetTargetMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get TargetMantenimiento from Repuestos */
export function useRepuestosGetTargetMantenimiento<
  TData = Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: RepuestosGetTargetMantenimientoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof repuestosGetTargetMantenimiento>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getRepuestosGetTargetMantenimientoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Repuesto.
 */
export const repuestosDeleteRef = (
  id: number,
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/Repuestos(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getRepuestosDeleteRefMutationKey = () => ['repuestosDeleteRef'] as const;

export const getRepuestosDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof repuestosDeleteRef>>,
    TError,
    RepuestosDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof repuestosDeleteRef>>,
  TError,
  RepuestosDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosDeleteRef>>,
    RepuestosDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return repuestosDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosDeleteRef>>>;

export type RepuestosDeleteRefMutationError = ErrorType<void>;
export type RepuestosDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de Repuesto. */
export const useRepuestosDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof repuestosDeleteRef>>,
      TError,
      RepuestosDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof repuestosDeleteRef>>,
  TError,
  RepuestosDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getRepuestosDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Repuesto.
 */
export const repuestosUpdateRef = (
  id: number,
  navigationProperty: 'Marca' | 'TargetMantenimiento',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Repuestos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getRepuestosUpdateRefMutationKey = () => ['repuestosUpdateRef'] as const;

export const getRepuestosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof repuestosUpdateRef>>,
    TError,
    RepuestosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof repuestosUpdateRef>>,
  TError,
  RepuestosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosUpdateRef>>,
    RepuestosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return repuestosUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosUpdateRef>>>;
export type RepuestosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type RepuestosUpdateRefMutationError = ErrorType<void>;
export type RepuestosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca' | 'TargetMantenimiento';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Repuesto. */
export const useRepuestosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof repuestosUpdateRef>>,
      TError,
      RepuestosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof repuestosUpdateRef>>,
  TError,
  RepuestosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getRepuestosUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Repuesto.
 */
export const repuestosCreateRef = (
  id: number,
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Repuestos(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getRepuestosCreateRefMutationKey = () => ['repuestosCreateRef'] as const;

export const getRepuestosCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof repuestosCreateRef>>,
    TError,
    RepuestosCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof repuestosCreateRef>>,
  TError,
  RepuestosCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getRepuestosCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof repuestosCreateRef>>,
    RepuestosCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return repuestosCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type RepuestosCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof repuestosCreateRef>>>;
export type RepuestosCreateRefMutationBody = BodyType<ReferenceCreate>;
export type RepuestosCreateRefMutationError = ErrorType<void>;
export type RepuestosCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Kits' | 'PeriodicidadesMantenimiento' | 'RecomendacionesModeloVehiculo';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Repuesto. */
export const useRepuestosCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof repuestosCreateRef>>,
      TError,
      RepuestosCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof repuestosCreateRef>>,
  TError,
  RepuestosCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getRepuestosCreateRefMutationOptions(options), queryClient);
};
