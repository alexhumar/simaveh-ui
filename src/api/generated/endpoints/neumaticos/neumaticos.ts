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
  GetNeumaticoParams,
  ListNeumaticoParams,
  Marca,
  Neumatico,
  NeumaticoCollectionResponseResponse,
  NeumaticosGetMarcaParams,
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
 * @summary Get entities from Neumaticos
 */
export const listNeumatico = (
  params?: ListNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<NeumaticoCollectionResponseResponse>(
    { url: `/simaveh/Neumaticos`, method: 'GET', params, signal },
    options,
  );
};

export const getListNeumaticoQueryKey = (params?: ListNeumaticoParams) => {
  return [`/simaveh/Neumaticos`, ...(params ? [params] : [])] as const;
};

export const getListNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListNeumaticoQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listNeumatico>>> = ({ signal }) =>
    listNeumatico(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listNeumatico>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof listNeumatico>>>;
export type ListNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Neumaticos */
export function useListNeumatico<
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListNeumaticoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listNeumatico>>,
          TError,
          Awaited<ReturnType<typeof listNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Neumaticos */
export function useListNeumatico<
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listNeumatico>>,
          TError,
          Awaited<ReturnType<typeof listNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Neumaticos */
export function useListNeumatico<
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Neumaticos */
export function useListNeumatico<
  TData = Awaited<ReturnType<typeof listNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListNeumaticoQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Neumaticos
 */
export const createNeumatico = (
  neumatico: BodyType<Neumatico>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Neumatico>(
    {
      url: `/simaveh/Neumaticos`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: neumatico,
      signal,
    },
    options,
  );
};

export const getCreateNeumaticoMutationKey = () => ['createNeumatico'] as const;

export const getCreateNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createNeumatico>>,
    TError,
    CreateNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createNeumatico>>,
  TError,
  CreateNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getCreateNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createNeumatico>>, CreateNeumaticoMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createNeumatico(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof createNeumatico>>>;
export type CreateNeumaticoMutationBody = BodyType<Neumatico>;
export type CreateNeumaticoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateNeumaticoMutationVariables = { data: BodyType<Neumatico> };

/** @summary Add new entity to Neumaticos */
export const useCreateNeumatico = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createNeumatico>>,
      TError,
      CreateNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createNeumatico>>,
  TError,
  CreateNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getCreateNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Neumaticos by key
 */
export const getNeumatico = (
  id: number,
  params?: GetNeumaticoParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Neumatico>({ url: `/simaveh/Neumaticos(${id})`, method: 'GET', params, signal }, options);
};

export const getGetNeumaticoQueryKey = (id: number, params?: GetNeumaticoParams) => {
  return [`/simaveh/Neumaticos(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetNeumaticoQueryOptions = <
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetNeumaticoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getNeumatico>>> = ({ signal }) =>
    getNeumatico(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getNeumatico>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetNeumaticoQueryResult = NonNullable<Awaited<ReturnType<typeof getNeumatico>>>;
export type GetNeumaticoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Neumaticos by key */
export function useGetNeumatico<
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetNeumaticoParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getNeumatico>>,
          TError,
          Awaited<ReturnType<typeof getNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Neumaticos by key */
export function useGetNeumatico<
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getNeumatico>>,
          TError,
          Awaited<ReturnType<typeof getNeumatico>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Neumaticos by key */
export function useGetNeumatico<
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Neumaticos by key */
export function useGetNeumatico<
  TData = Awaited<ReturnType<typeof getNeumatico>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetNeumaticoParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getNeumatico>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetNeumaticoQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Neumatico existente (todas sus propiedades).
 */
export const replaceNeumatico = (
  id: number,
  neumatico: BodyType<Neumatico>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Neumaticos(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: neumatico,
      signal,
    },
    options,
  );
};

export const getReplaceNeumaticoMutationKey = () => ['replaceNeumatico'] as const;

export const getReplaceNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceNeumatico>>,
    TError,
    ReplaceNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceNeumatico>>,
  TError,
  ReplaceNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceNeumatico>>,
    ReplaceNeumaticoMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceNeumatico(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof replaceNeumatico>>>;
export type ReplaceNeumaticoMutationBody = BodyType<Neumatico>;
export type ReplaceNeumaticoMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceNeumaticoMutationVariables = { id: number; data: BodyType<Neumatico> };

/** @summary Reemplaza un/a Neumatico existente (todas sus propiedades). */
export const useReplaceNeumatico = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceNeumatico>>,
      TError,
      ReplaceNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceNeumatico>>,
  TError,
  ReplaceNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getReplaceNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Neumaticos
 */
export const deleteNeumatico = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Neumaticos(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteNeumaticoMutationKey = () => ['deleteNeumatico'] as const;

export const getDeleteNeumaticoMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteNeumatico>>,
    TError,
    DeleteNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteNeumatico>>,
  TError,
  DeleteNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteNeumatico>>, DeleteNeumaticoMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteNeumatico(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof deleteNeumatico>>>;

export type DeleteNeumaticoMutationError = ErrorType<void | ErrorResponse>;
export type DeleteNeumaticoMutationVariables = { id: number };

/** @summary Delete entity from Neumaticos */
export const useDeleteNeumatico = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteNeumatico>>,
      TError,
      DeleteNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteNeumatico>>,
  TError,
  DeleteNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getDeleteNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Neumaticos
 */
export const updateNeumatico = (
  id: number,
  neumatico: BodyType<Neumatico>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Neumaticos(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: neumatico,
      signal,
    },
    options,
  );
};

export const getUpdateNeumaticoMutationKey = () => ['updateNeumatico'] as const;

export const getUpdateNeumaticoMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateNeumatico>>,
    TError,
    UpdateNeumaticoMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateNeumatico>>,
  TError,
  UpdateNeumaticoMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateNeumaticoMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateNeumatico>>, UpdateNeumaticoMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateNeumatico(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateNeumaticoMutationResult = NonNullable<Awaited<ReturnType<typeof updateNeumatico>>>;
export type UpdateNeumaticoMutationBody = BodyType<Neumatico>;
export type UpdateNeumaticoMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateNeumaticoMutationVariables = { id: number; data: BodyType<Neumatico> };

/** @summary Update entity in Neumaticos */
export const useUpdateNeumatico = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateNeumatico>>,
      TError,
      UpdateNeumaticoMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateNeumatico>>,
  TError,
  UpdateNeumaticoMutationVariables,
  TContext
> => {
  return useMutation(getUpdateNeumaticoMutationOptions(options), queryClient);
};
/**
 * @summary Get Marca from Neumaticos
 */
export const neumaticosGetMarca = (
  id: number,
  params?: NeumaticosGetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>({ url: `/simaveh/Neumaticos(${id})/Marca`, method: 'GET', params, signal }, options);
};

export const getNeumaticosGetMarcaQueryKey = (id: number, params?: NeumaticosGetMarcaParams) => {
  return [`/simaveh/Neumaticos(${id})/Marca`, ...(params ? [params] : [])] as const;
};

export const getNeumaticosGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: NeumaticosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getNeumaticosGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof neumaticosGetMarca>>> = ({ signal }) =>
    neumaticosGetMarca(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof neumaticosGetMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type NeumaticosGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof neumaticosGetMarca>>>;
export type NeumaticosGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from Neumaticos */
export function useNeumaticosGetMarca<
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | NeumaticosGetMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof neumaticosGetMarca>>,
          TError,
          Awaited<ReturnType<typeof neumaticosGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from Neumaticos */
export function useNeumaticosGetMarca<
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: NeumaticosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof neumaticosGetMarca>>,
          TError,
          Awaited<ReturnType<typeof neumaticosGetMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from Neumaticos */
export function useNeumaticosGetMarca<
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: NeumaticosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marca from Neumaticos */
export function useNeumaticosGetMarca<
  TData = Awaited<ReturnType<typeof neumaticosGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: NeumaticosGetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof neumaticosGetMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getNeumaticosGetMarcaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Cambia la entidad relacionada de una navegacion simple de Neumatico.
 */
export const neumaticosUpdateRef = (
  id: number,
  navigationProperty: 'Marca',
  referenceUpdate: BodyType<ReferenceUpdate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Neumaticos(${id})/${navigationProperty}/$ref`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: referenceUpdate,
      signal,
    },
    options,
  );
};

export const getNeumaticosUpdateRefMutationKey = () => ['neumaticosUpdateRef'] as const;

export const getNeumaticosUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof neumaticosUpdateRef>>,
    TError,
    NeumaticosUpdateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof neumaticosUpdateRef>>,
  TError,
  NeumaticosUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getNeumaticosUpdateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof neumaticosUpdateRef>>,
    NeumaticosUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return neumaticosUpdateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type NeumaticosUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof neumaticosUpdateRef>>>;
export type NeumaticosUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type NeumaticosUpdateRefMutationError = ErrorType<void>;
export type NeumaticosUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de Neumatico. */
export const useNeumaticosUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof neumaticosUpdateRef>>,
      TError,
      NeumaticosUpdateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof neumaticosUpdateRef>>,
  TError,
  NeumaticosUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getNeumaticosUpdateRefMutationOptions(options), queryClient);
};
