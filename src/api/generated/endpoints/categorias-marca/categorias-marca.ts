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
  CategoriaMarca,
  CategoriaMarcaCollectionResponseResponse,
  CategoriasMarcaListMarcasParams,
  ErrorResponse,
  ErroresValidacion,
  GetCategoriaMarcaParams,
  ListCategoriaMarcaParams,
  MarcaCollectionResponseResponse,
  ReferenceCreate,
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
 * @summary Get entities from CategoriasMarca
 */
export const listCategoriaMarca = (
  params?: ListCategoriaMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<CategoriaMarcaCollectionResponseResponse>(
    { url: `/simaveh/CategoriasMarca`, method: 'GET', params, signal },
    options,
  );
};

export const getListCategoriaMarcaQueryKey = (params?: ListCategoriaMarcaParams) => {
  return [`/simaveh/CategoriasMarca`, ...(params ? [params] : [])] as const;
};

export const getListCategoriaMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListCategoriaMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListCategoriaMarcaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listCategoriaMarca>>> = ({ signal }) =>
    listCategoriaMarca(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listCategoriaMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListCategoriaMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof listCategoriaMarca>>>;
export type ListCategoriaMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from CategoriasMarca */
export function useListCategoriaMarca<
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params: undefined | ListCategoriaMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof listCategoriaMarca>>,
          TError,
          Awaited<ReturnType<typeof listCategoriaMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from CategoriasMarca */
export function useListCategoriaMarca<
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListCategoriaMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listCategoriaMarca>>,
          TError,
          Awaited<ReturnType<typeof listCategoriaMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from CategoriasMarca */
export function useListCategoriaMarca<
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListCategoriaMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from CategoriasMarca */
export function useListCategoriaMarca<
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListCategoriaMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListCategoriaMarcaQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to CategoriasMarca
 */
export const createCategoriaMarca = (
  categoriaMarca: BodyType<CategoriaMarca>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<CategoriaMarca>(
    {
      url: `/simaveh/CategoriasMarca`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: categoriaMarca,
      signal,
    },
    options,
  );
};

export const getCreateCategoriaMarcaMutationKey = () => ['createCategoriaMarca'] as const;

export const getCreateCategoriaMarcaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createCategoriaMarca>>,
    TError,
    CreateCategoriaMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createCategoriaMarca>>,
  TError,
  CreateCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateCategoriaMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createCategoriaMarca>>,
    CreateCategoriaMarcaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createCategoriaMarca(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateCategoriaMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof createCategoriaMarca>>>;
export type CreateCategoriaMarcaMutationBody = BodyType<CategoriaMarca>;
export type CreateCategoriaMarcaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateCategoriaMarcaMutationVariables = { data: BodyType<CategoriaMarca> };

/** @summary Add new entity to CategoriasMarca */
export const useCreateCategoriaMarca = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createCategoriaMarca>>,
      TError,
      CreateCategoriaMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof createCategoriaMarca>>,
  TError,
  CreateCategoriaMarcaMutationVariables,
  TContext
> => {
  return useMutation(getCreateCategoriaMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from CategoriasMarca by key
 */
export const getCategoriaMarca = (
  id: number,
  params?: GetCategoriaMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<CategoriaMarca>({ url: `/simaveh/CategoriasMarca(${id})`, method: 'GET', params, signal }, options);
};

export const getGetCategoriaMarcaQueryKey = (id: number, params?: GetCategoriaMarcaParams) => {
  return [`/simaveh/CategoriasMarca(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetCategoriaMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetCategoriaMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetCategoriaMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getCategoriaMarca>>> = ({ signal }) =>
    getCategoriaMarca(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getCategoriaMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetCategoriaMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof getCategoriaMarca>>>;
export type GetCategoriaMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from CategoriasMarca by key */
export function useGetCategoriaMarca<
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | GetCategoriaMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getCategoriaMarca>>,
          TError,
          Awaited<ReturnType<typeof getCategoriaMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from CategoriasMarca by key */
export function useGetCategoriaMarca<
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetCategoriaMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getCategoriaMarca>>,
          TError,
          Awaited<ReturnType<typeof getCategoriaMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from CategoriasMarca by key */
export function useGetCategoriaMarca<
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetCategoriaMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from CategoriasMarca by key */
export function useGetCategoriaMarca<
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetCategoriaMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetCategoriaMarcaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a CategoriaMarca existente (todas sus propiedades).
 */
export const replaceCategoriaMarca = (
  id: number,
  categoriaMarca: BodyType<CategoriaMarca>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/CategoriasMarca(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: categoriaMarca,
      signal,
    },
    options,
  );
};

export const getReplaceCategoriaMarcaMutationKey = () => ['replaceCategoriaMarca'] as const;

export const getReplaceCategoriaMarcaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceCategoriaMarca>>,
    TError,
    ReplaceCategoriaMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceCategoriaMarca>>,
  TError,
  ReplaceCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceCategoriaMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceCategoriaMarca>>,
    ReplaceCategoriaMarcaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceCategoriaMarca(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceCategoriaMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceCategoriaMarca>>>;
export type ReplaceCategoriaMarcaMutationBody = BodyType<CategoriaMarca>;
export type ReplaceCategoriaMarcaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceCategoriaMarcaMutationVariables = { id: number; data: BodyType<CategoriaMarca> };

/** @summary Reemplaza un/a CategoriaMarca existente (todas sus propiedades). */
export const useReplaceCategoriaMarca = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceCategoriaMarca>>,
      TError,
      ReplaceCategoriaMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof replaceCategoriaMarca>>,
  TError,
  ReplaceCategoriaMarcaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceCategoriaMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from CategoriasMarca
 */
export const deleteCategoriaMarca = (
  id: number,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>({ url: `/simaveh/CategoriasMarca(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteCategoriaMarcaMutationKey = () => ['deleteCategoriaMarca'] as const;

export const getDeleteCategoriaMarcaMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteCategoriaMarca>>,
    TError,
    DeleteCategoriaMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteCategoriaMarca>>,
  TError,
  DeleteCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteCategoriaMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteCategoriaMarca>>,
    DeleteCategoriaMarcaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteCategoriaMarca(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteCategoriaMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteCategoriaMarca>>>;

export type DeleteCategoriaMarcaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteCategoriaMarcaMutationVariables = { id: number };

/** @summary Delete entity from CategoriasMarca */
export const useDeleteCategoriaMarca = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteCategoriaMarca>>,
      TError,
      DeleteCategoriaMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteCategoriaMarca>>,
  TError,
  DeleteCategoriaMarcaMutationVariables,
  TContext
> => {
  return useMutation(getDeleteCategoriaMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in CategoriasMarca
 */
export const updateCategoriaMarca = (
  id: number,
  categoriaMarca: BodyType<CategoriaMarca>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/CategoriasMarca(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: categoriaMarca,
      signal,
    },
    options,
  );
};

export const getUpdateCategoriaMarcaMutationKey = () => ['updateCategoriaMarca'] as const;

export const getUpdateCategoriaMarcaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateCategoriaMarca>>,
    TError,
    UpdateCategoriaMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateCategoriaMarca>>,
  TError,
  UpdateCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateCategoriaMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateCategoriaMarca>>,
    UpdateCategoriaMarcaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateCategoriaMarca(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateCategoriaMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof updateCategoriaMarca>>>;
export type UpdateCategoriaMarcaMutationBody = BodyType<CategoriaMarca>;
export type UpdateCategoriaMarcaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateCategoriaMarcaMutationVariables = { id: number; data: BodyType<CategoriaMarca> };

/** @summary Update entity in CategoriasMarca */
export const useUpdateCategoriaMarca = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateCategoriaMarca>>,
      TError,
      UpdateCategoriaMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof updateCategoriaMarca>>,
  TError,
  UpdateCategoriaMarcaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateCategoriaMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Get Marcas from CategoriasMarca
 */
export const categoriasMarcaListMarcas = (
  id: number,
  params?: CategoriasMarcaListMarcasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MarcaCollectionResponseResponse>(
    { url: `/simaveh/CategoriasMarca(${id})/Marcas`, method: 'GET', params, signal },
    options,
  );
};

export const getCategoriasMarcaListMarcasQueryKey = (id: number, params?: CategoriasMarcaListMarcasParams) => {
  return [`/simaveh/CategoriasMarca(${id})/Marcas`, ...(params ? [params] : [])] as const;
};

export const getCategoriasMarcaListMarcasQueryOptions = <
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: CategoriasMarcaListMarcasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getCategoriasMarcaListMarcasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>> = ({ signal }) =>
    categoriasMarcaListMarcas(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type CategoriasMarcaListMarcasQueryResult = NonNullable<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>>;
export type CategoriasMarcaListMarcasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marcas from CategoriasMarca */
export function useCategoriasMarcaListMarcas<
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | CategoriasMarcaListMarcasParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
          TError,
          Awaited<ReturnType<typeof categoriasMarcaListMarcas>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marcas from CategoriasMarca */
export function useCategoriasMarcaListMarcas<
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: CategoriasMarcaListMarcasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
          TError,
          Awaited<ReturnType<typeof categoriasMarcaListMarcas>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marcas from CategoriasMarca */
export function useCategoriasMarcaListMarcas<
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: CategoriasMarcaListMarcasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Marcas from CategoriasMarca */
export function useCategoriasMarcaListMarcas<
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: CategoriasMarcaListMarcasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getCategoriasMarcaListMarcasQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de CategoriaMarca.
 */
export const categoriasMarcaDeleteRef = (
  id: number,
  navigationProperty: 'Marcas',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/CategoriasMarca(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getCategoriasMarcaDeleteRefMutationKey = () => ['categoriasMarcaDeleteRef'] as const;

export const getCategoriasMarcaDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
    TError,
    CategoriasMarcaDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
  TError,
  CategoriasMarcaDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getCategoriasMarcaDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
    CategoriasMarcaDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return categoriasMarcaDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CategoriasMarcaDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>>;

export type CategoriasMarcaDeleteRefMutationError = ErrorType<void>;
export type CategoriasMarcaDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'Marcas';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de CategoriaMarca. */
export const useCategoriasMarcaDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
      TError,
      CategoriasMarcaDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
  TError,
  CategoriasMarcaDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getCategoriasMarcaDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de CategoriaMarca.
 */
export const categoriasMarcaCreateRef = (
  id: number,
  navigationProperty: 'Marcas',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/CategoriasMarca(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getCategoriasMarcaCreateRefMutationKey = () => ['categoriasMarcaCreateRef'] as const;

export const getCategoriasMarcaCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
    TError,
    CategoriasMarcaCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
  TError,
  CategoriasMarcaCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getCategoriasMarcaCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
    CategoriasMarcaCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return categoriasMarcaCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CategoriasMarcaCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof categoriasMarcaCreateRef>>>;
export type CategoriasMarcaCreateRefMutationBody = BodyType<ReferenceCreate>;
export type CategoriasMarcaCreateRefMutationError = ErrorType<void>;
export type CategoriasMarcaCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marcas';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de CategoriaMarca. */
export const useCategoriasMarcaCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
      TError,
      CategoriasMarcaCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
  TError,
  CategoriasMarcaCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getCategoriasMarcaCreateRefMutationOptions(options), queryClient);
};
