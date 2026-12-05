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
  Direccion,
  DireccionCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetDireccionParams,
  ListDireccionParams,
  Localidad,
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
 * @summary Get entities from Direcciones
 */
export const listDireccion = (
  params?: ListDireccionParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<DireccionCollectionResponseResponse>(
    { url: `/simaveh/Direcciones`, method: 'GET', params, signal },
    options,
  );
};

export const getListDireccionQueryKey = (params?: ListDireccionParams) => {
  return [`/simaveh/Direcciones`, ...(params ? [params] : [])] as const;
};

export const getListDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListDireccionQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listDireccion>>> = ({ signal }) =>
    listDireccion(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listDireccion>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListDireccionQueryResult = NonNullable<Awaited<ReturnType<typeof listDireccion>>>;
export type ListDireccionQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Direcciones */
export function useListDireccion<
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListDireccionParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listDireccion>>,
          TError,
          Awaited<ReturnType<typeof listDireccion>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Direcciones */
export function useListDireccion<
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listDireccion>>,
          TError,
          Awaited<ReturnType<typeof listDireccion>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Direcciones */
export function useListDireccion<
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Direcciones */
export function useListDireccion<
  TData = Awaited<ReturnType<typeof listDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListDireccionQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Direcciones
 */
export const createDireccion = (
  direccion: BodyType<Direccion>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Direccion>(
    {
      url: `/simaveh/Direcciones`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: direccion,
      signal,
    },
    options,
  );
};

export const getCreateDireccionMutationKey = () => ['createDireccion'] as const;

export const getCreateDireccionMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createDireccion>>,
    TError,
    CreateDireccionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createDireccion>>,
  TError,
  CreateDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getCreateDireccionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createDireccion>>, CreateDireccionMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createDireccion(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof createDireccion>>>;
export type CreateDireccionMutationBody = BodyType<Direccion>;
export type CreateDireccionMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateDireccionMutationVariables = { data: BodyType<Direccion> };

/** @summary Add new entity to Direcciones */
export const useCreateDireccion = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createDireccion>>,
      TError,
      CreateDireccionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createDireccion>>,
  TError,
  CreateDireccionMutationVariables,
  TContext
> => {
  return useMutation(getCreateDireccionMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Direcciones by key
 */
export const getDireccion = (
  id: number,
  params?: GetDireccionParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Direccion>({ url: `/simaveh/Direcciones(${id})`, method: 'GET', params, signal }, options);
};

export const getGetDireccionQueryKey = (id: number, params?: GetDireccionParams) => {
  return [`/simaveh/Direcciones(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetDireccionQueryOptions = <
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetDireccionQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getDireccion>>> = ({ signal }) =>
    getDireccion(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getDireccion>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetDireccionQueryResult = NonNullable<Awaited<ReturnType<typeof getDireccion>>>;
export type GetDireccionQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Direcciones by key */
export function useGetDireccion<
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetDireccionParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getDireccion>>,
          TError,
          Awaited<ReturnType<typeof getDireccion>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Direcciones by key */
export function useGetDireccion<
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getDireccion>>,
          TError,
          Awaited<ReturnType<typeof getDireccion>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Direcciones by key */
export function useGetDireccion<
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Direcciones by key */
export function useGetDireccion<
  TData = Awaited<ReturnType<typeof getDireccion>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetDireccionParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getDireccion>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetDireccionQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Direccion existente (todas sus propiedades).
 */
export const replaceDireccion = (
  id: number,
  direccion: BodyType<Direccion>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Direcciones(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: direccion,
      signal,
    },
    options,
  );
};

export const getReplaceDireccionMutationKey = () => ['replaceDireccion'] as const;

export const getReplaceDireccionMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceDireccion>>,
    TError,
    ReplaceDireccionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceDireccion>>,
  TError,
  ReplaceDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceDireccionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceDireccion>>,
    ReplaceDireccionMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceDireccion(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof replaceDireccion>>>;
export type ReplaceDireccionMutationBody = BodyType<Direccion>;
export type ReplaceDireccionMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceDireccionMutationVariables = { id: number; data: BodyType<Direccion> };

/** @summary Reemplaza un/a Direccion existente (todas sus propiedades). */
export const useReplaceDireccion = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceDireccion>>,
      TError,
      ReplaceDireccionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceDireccion>>,
  TError,
  ReplaceDireccionMutationVariables,
  TContext
> => {
  return useMutation(getReplaceDireccionMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Direcciones
 */
export const deleteDireccion = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Direcciones(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteDireccionMutationKey = () => ['deleteDireccion'] as const;

export const getDeleteDireccionMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteDireccion>>,
    TError,
    DeleteDireccionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteDireccion>>,
  TError,
  DeleteDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteDireccionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteDireccion>>, DeleteDireccionMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteDireccion(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof deleteDireccion>>>;

export type DeleteDireccionMutationError = ErrorType<void | ErrorResponse>;
export type DeleteDireccionMutationVariables = { id: number };

/** @summary Delete entity from Direcciones */
export const useDeleteDireccion = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteDireccion>>,
      TError,
      DeleteDireccionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteDireccion>>,
  TError,
  DeleteDireccionMutationVariables,
  TContext
> => {
  return useMutation(getDeleteDireccionMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Direcciones
 */
export const updateDireccion = (
  id: number,
  direccion: BodyType<Direccion>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Direcciones(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: direccion,
      signal,
    },
    options,
  );
};

export const getUpdateDireccionMutationKey = () => ['updateDireccion'] as const;

export const getUpdateDireccionMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateDireccion>>,
    TError,
    UpdateDireccionMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateDireccion>>,
  TError,
  UpdateDireccionMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateDireccionMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateDireccion>>, UpdateDireccionMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateDireccion(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateDireccionMutationResult = NonNullable<Awaited<ReturnType<typeof updateDireccion>>>;
export type UpdateDireccionMutationBody = BodyType<Direccion>;
export type UpdateDireccionMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateDireccionMutationVariables = { id: number; data: BodyType<Direccion> };

/** @summary Update entity in Direcciones */
export const useUpdateDireccion = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateDireccion>>,
      TError,
      UpdateDireccionMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateDireccion>>,
  TError,
  UpdateDireccionMutationVariables,
  TContext
> => {
  return useMutation(getUpdateDireccionMutationOptions(options), queryClient);
};
/**
 * @summary Get Localidad from Direcciones
 */
export const direccionesGetLocalidad = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Localidad>({ url: `/simaveh/Direcciones(${id})/Localidad`, method: 'GET', signal }, options);
};

export const getDireccionesGetLocalidadQueryKey = (id: number) => {
  return [`/simaveh/Direcciones(${id})/Localidad`] as const;
};

export const getDireccionesGetLocalidadQueryOptions = <
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getDireccionesGetLocalidadQueryKey(id);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof direccionesGetLocalidad>>> = ({ signal }) =>
    direccionesGetLocalidad(id, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof direccionesGetLocalidad>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type DireccionesGetLocalidadQueryResult = NonNullable<Awaited<ReturnType<typeof direccionesGetLocalidad>>>;
export type DireccionesGetLocalidadQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Localidad from Direcciones */
export function useDireccionesGetLocalidad<
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof direccionesGetLocalidad>>,
          TError,
          Awaited<ReturnType<typeof direccionesGetLocalidad>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Localidad from Direcciones */
export function useDireccionesGetLocalidad<
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof direccionesGetLocalidad>>,
          TError,
          Awaited<ReturnType<typeof direccionesGetLocalidad>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Localidad from Direcciones */
export function useDireccionesGetLocalidad<
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Localidad from Direcciones */
export function useDireccionesGetLocalidad<
  TData = Awaited<ReturnType<typeof direccionesGetLocalidad>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof direccionesGetLocalidad>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getDireccionesGetLocalidadQueryOptions(id, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Direccion.
 */
export const direccionesUpdateRef = (
  id: number,
  navigationProperty: 'Localidad',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Direcciones(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getDireccionesUpdateRefMutationKey = () => ['direccionesUpdateRef'] as const;

export const getDireccionesUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof direccionesUpdateRef>>,
    TError,
    DireccionesUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof direccionesUpdateRef>>,
  TError,
  DireccionesUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getDireccionesUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof direccionesUpdateRef>>,
    DireccionesUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return direccionesUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DireccionesUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof direccionesUpdateRef>>>;
export type DireccionesUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type DireccionesUpdateRefMutationError = ErrorType<void>;
export type DireccionesUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Localidad';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Direccion. */
export const useDireccionesUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof direccionesUpdateRef>>,
      TError,
      DireccionesUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof direccionesUpdateRef>>,
  TError,
  DireccionesUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getDireccionesUpdateRefMutationOptions(options), queryClient);
};
