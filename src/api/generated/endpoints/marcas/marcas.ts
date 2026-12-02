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
  CategoriaMarcaCollectionResponseResponse,
  ErrorResponse,
  ErroresValidacion,
  GetMarcaParams,
  ListMarcaParams,
  Marca,
  MarcaCollectionResponseResponse,
  MarcasListCategoriasParams,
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
 * @summary Get entities from Marcas
 */
export const listMarca = (
  params?: ListMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<MarcaCollectionResponseResponse>(
    { url: `/simaveh/Marcas`, method: 'GET', params, signal },
    options,
  );
};

export const getListMarcaQueryKey = (params?: ListMarcaParams) => {
  return [`/simaveh/Marcas`, ...(params ? [params] : [])] as const;
};

export const getListMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof listMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: ListMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListMarcaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMarca>>> = ({ signal }) =>
    listMarca(params, requestOptions, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type ListMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof listMarca>>>;
export type ListMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Marcas */
export function useListMarca<TData = Awaited<ReturnType<typeof listMarca>>, TError = ErrorType<void | ErrorResponse>>(
  params: undefined | ListMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof listMarca>>, TError, Awaited<ReturnType<typeof listMarca>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Marcas */
export function useListMarca<TData = Awaited<ReturnType<typeof listMarca>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof listMarca>>,
          TError,
          Awaited<ReturnType<typeof listMarca>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Marcas */
export function useListMarca<TData = Awaited<ReturnType<typeof listMarca>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entities from Marcas */
export function useListMarca<TData = Awaited<ReturnType<typeof listMarca>>, TError = ErrorType<void | ErrorResponse>>(
  params?: ListMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getListMarcaQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Add new entity to Marcas
 */
export const createMarca = (
  marca: BodyType<Marca>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>(
    { url: `/simaveh/Marcas`, method: 'POST', headers: { 'Content-Type': 'application/json' }, data: marca, signal },
    options,
  );
};

export const getCreateMarcaMutationKey = () => ['createMarca'] as const;

export const getCreateMarcaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createMarca>>,
    TError,
    CreateMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof createMarca>>, TError, CreateMarcaMutationVariables, TContext> => {
  const mutationKey = getCreateMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createMarca>>, CreateMarcaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createMarca(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof createMarca>>>;
export type CreateMarcaMutationBody = BodyType<Marca>;
export type CreateMarcaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateMarcaMutationVariables = { data: BodyType<Marca> };

/** @summary Add new entity to Marcas */
export const useCreateMarca = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createMarca>>,
      TError,
      CreateMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof createMarca>>, TError, CreateMarcaMutationVariables, TContext> => {
  return useMutation(getCreateMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Marcas by key
 */
export const getMarca = (
  id: number,
  params?: GetMarcaParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<Marca>({ url: `/simaveh/Marcas(${id})`, method: 'GET', params, signal }, options);
};

export const getGetMarcaQueryKey = (id: number, params?: GetMarcaParams) => {
  return [`/simaveh/Marcas(${id})`, ...(params ? [params] : [])] as const;
};

export const getGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof getMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: GetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMarca>>> = ({ signal }) =>
    getMarca(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof getMarca>>>;
export type GetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Marcas by key */
export function useGetMarca<TData = Awaited<ReturnType<typeof getMarca>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params: undefined | GetMarcaParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getMarca>>, TError, Awaited<ReturnType<typeof getMarca>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Marcas by key */
export function useGetMarca<TData = Awaited<ReturnType<typeof getMarca>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof getMarca>>, TError, Awaited<ReturnType<typeof getMarca>>>,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Marcas by key */
export function useGetMarca<TData = Awaited<ReturnType<typeof getMarca>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get entity from Marcas by key */
export function useGetMarca<TData = Awaited<ReturnType<typeof getMarca>>, TError = ErrorType<void | ErrorResponse>>(
  id: number,
  params?: GetMarcaParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getGetMarcaQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Reemplaza un/a Marca existente (todas sus propiedades).
 */
export const replaceMarca = (
  id: number,
  marca: BodyType<Marca>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Marcas(${id})`,
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      data: marca,
      signal,
    },
    options,
  );
};

export const getReplaceMarcaMutationKey = () => ['replaceMarca'] as const;

export const getReplaceMarcaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceMarca>>,
    TError,
    ReplaceMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof replaceMarca>>, TError, ReplaceMarcaMutationVariables, TContext> => {
  const mutationKey = getReplaceMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceMarca>>, ReplaceMarcaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceMarca(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceMarca>>>;
export type ReplaceMarcaMutationBody = BodyType<Marca>;
export type ReplaceMarcaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceMarcaMutationVariables = { id: number; data: BodyType<Marca> };

/** @summary Reemplaza un/a Marca existente (todas sus propiedades). */
export const useReplaceMarca = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceMarca>>,
      TError,
      ReplaceMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof replaceMarca>>, TError, ReplaceMarcaMutationVariables, TContext> => {
  return useMutation(getReplaceMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Marcas
 */
export const deleteMarca = (id: number, options?: SecondParameter<typeof httpClient>, signal?: AbortSignal) => {
  return httpClient<void>({ url: `/simaveh/Marcas(${id})`, method: 'DELETE', signal }, options);
};

export const getDeleteMarcaMutationKey = () => ['deleteMarca'] as const;

export const getDeleteMarcaMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteMarca>>,
    TError,
    DeleteMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteMarca>>, TError, DeleteMarcaMutationVariables, TContext> => {
  const mutationKey = getDeleteMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteMarca>>, DeleteMarcaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteMarca(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMarca>>>;

export type DeleteMarcaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteMarcaMutationVariables = { id: number };

/** @summary Delete entity from Marcas */
export const useDeleteMarca = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteMarca>>,
      TError,
      DeleteMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof deleteMarca>>, TError, DeleteMarcaMutationVariables, TContext> => {
  return useMutation(getDeleteMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Marcas
 */
export const updateMarca = (
  id: number,
  marca: BodyType<Marca>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Marcas(${id})`,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      data: marca,
      signal,
    },
    options,
  );
};

export const getUpdateMarcaMutationKey = () => ['updateMarca'] as const;

export const getUpdateMarcaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateMarca>>,
    TError,
    UpdateMarcaMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<Awaited<ReturnType<typeof updateMarca>>, TError, UpdateMarcaMutationVariables, TContext> => {
  const mutationKey = getUpdateMarcaMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateMarca>>, UpdateMarcaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateMarca(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateMarcaMutationResult = NonNullable<Awaited<ReturnType<typeof updateMarca>>>;
export type UpdateMarcaMutationBody = BodyType<Marca>;
export type UpdateMarcaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateMarcaMutationVariables = { id: number; data: BodyType<Marca> };

/** @summary Update entity in Marcas */
export const useUpdateMarca = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateMarca>>,
      TError,
      UpdateMarcaMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof updateMarca>>, TError, UpdateMarcaMutationVariables, TContext> => {
  return useMutation(getUpdateMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Get Categorias from Marcas
 */
export const marcasListCategorias = (
  id: number,
  params?: MarcasListCategoriasParams,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<CategoriaMarcaCollectionResponseResponse>(
    { url: `/simaveh/Marcas(${id})/Categorias`, method: 'GET', params, signal },
    options,
  );
};

export const getMarcasListCategoriasQueryKey = (id: number, params?: MarcasListCategoriasParams) => {
  return [`/simaveh/Marcas(${id})/Categorias`, ...(params ? [params] : [])] as const;
};

export const getMarcasListCategoriasQueryOptions = <
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MarcasListCategoriasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getMarcasListCategoriasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof marcasListCategorias>>> = ({ signal }) =>
    marcasListCategorias(id, params, requestOptions, signal);

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof marcasListCategorias>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type MarcasListCategoriasQueryResult = NonNullable<Awaited<ReturnType<typeof marcasListCategorias>>>;
export type MarcasListCategoriasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Categorias from Marcas */
export function useMarcasListCategorias<
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params: undefined | MarcasListCategoriasParams,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof marcasListCategorias>>,
          TError,
          Awaited<ReturnType<typeof marcasListCategorias>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Categorias from Marcas */
export function useMarcasListCategorias<
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MarcasListCategoriasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof marcasListCategorias>>,
          TError,
          Awaited<ReturnType<typeof marcasListCategorias>>
        >,
        'initialData'
      >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Categorias from Marcas */
export function useMarcasListCategorias<
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MarcasListCategoriasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> };
/** @summary Get Categorias from Marcas */
export function useMarcasListCategorias<
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: number,
  params?: MarcasListCategoriasParams,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>>;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, TData, TError> } {
  const queryOptions = getMarcasListCategoriasQueryOptions(id, params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };

  return withQueryKey(query, queryOptions.queryKey);
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Marca.
 */
export const marcasDeleteRef = (
  id: number,
  navigationProperty: 'Categorias',
  idRelacionado: string,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    { url: `/simaveh/Marcas(${id})/${navigationProperty}(${idRelacionado})/$ref`, method: 'DELETE', signal },
    options,
  );
};

export const getMarcasDeleteRefMutationKey = () => ['marcasDeleteRef'] as const;

export const getMarcasDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof marcasDeleteRef>>,
    TError,
    MarcasDeleteRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof marcasDeleteRef>>,
  TError,
  MarcasDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getMarcasDeleteRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof marcasDeleteRef>>, MarcasDeleteRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return marcasDeleteRef(id, navigationProperty, idRelacionado, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type MarcasDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof marcasDeleteRef>>>;

export type MarcasDeleteRefMutationError = ErrorType<void>;
export type MarcasDeleteRefMutationVariables = { id: number; navigationProperty: 'Categorias'; idRelacionado: string };

/** @summary Quita una entidad relacionada de una coleccion de Marca. */
export const useMarcasDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof marcasDeleteRef>>,
      TError,
      MarcasDeleteRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof marcasDeleteRef>>,
  TError,
  MarcasDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getMarcasDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de Marca.
 */
export const marcasCreateRef = (
  id: number,
  navigationProperty: 'Categorias',
  referenceCreate: BodyType<ReferenceCreate>,
  options?: SecondParameter<typeof httpClient>,
  signal?: AbortSignal,
) => {
  return httpClient<void>(
    {
      url: `/simaveh/Marcas(${id})/${navigationProperty}/$ref`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: referenceCreate,
      signal,
    },
    options,
  );
};

export const getMarcasCreateRefMutationKey = () => ['marcasCreateRef'] as const;

export const getMarcasCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof marcasCreateRef>>,
    TError,
    MarcasCreateRefMutationVariables,
    TContext
  >;
  request?: SecondParameter<typeof httpClient>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof marcasCreateRef>>,
  TError,
  MarcasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getMarcasCreateRefMutationKey();
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof marcasCreateRef>>, MarcasCreateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return marcasCreateRef(id, navigationProperty, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type MarcasCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof marcasCreateRef>>>;
export type MarcasCreateRefMutationBody = BodyType<ReferenceCreate>;
export type MarcasCreateRefMutationError = ErrorType<void>;
export type MarcasCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Categorias';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Marca. */
export const useMarcasCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof marcasCreateRef>>,
      TError,
      MarcasCreateRefMutationVariables,
      TContext
    >;
    request?: SecondParameter<typeof httpClient>;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof marcasCreateRef>>,
  TError,
  MarcasCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getMarcasCreateRefMutationOptions(options), queryClient);
};
