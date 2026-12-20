/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import { useMutation, useQuery } from '@tanstack/vue-query';
import type {
  DataTag,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationReturnType,
  UseQueryOptions,
  UseQueryReturnType,
} from '@tanstack/vue-query';

import { computed, toValue, unref } from 'vue';
import type { MaybeRefOrGetter } from 'vue';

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

/**
 * @summary Get entities from CategoriasMarca
 */
export const listCategoriaMarca = (params?: MaybeRefOrGetter<ListCategoriaMarcaParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<CategoriaMarcaCollectionResponseResponse>({
    url: `/simaveh/CategoriasMarca`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListCategoriaMarcaQueryKey = (params?: MaybeRefOrGetter<ListCategoriaMarcaParams>) => {
  const queryKey = ['simaveh', 'CategoriasMarca', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listCategoriaMarca>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListCategoriaMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListCategoriaMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListCategoriaMarcaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listCategoriaMarca>>> = ({ signal }) =>
    listCategoriaMarca(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listCategoriaMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listCategoriaMarca>>, TError> };
};

export type ListCategoriaMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof listCategoriaMarca>>>;
export type ListCategoriaMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from CategoriasMarca */
export function useListCategoriaMarca<
  TData = Awaited<ReturnType<typeof listCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListCategoriaMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listCategoriaMarca>>, TError>;
} {
  const queryOptions = getListCategoriaMarcaQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listCategoriaMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listCategoriaMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listCategoriaMarca>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to CategoriasMarca
 */
export const createCategoriaMarca = (categoriaMarca: MaybeRefOrGetter<CategoriaMarca>, signal?: AbortSignal) => {
  categoriaMarca = toValue(categoriaMarca);

  return httpClient<CategoriaMarca>({
    url: `/simaveh/CategoriasMarca`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: categoriaMarca,
    signal,
  });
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
}): UseMutationOptions<
  Awaited<ReturnType<typeof createCategoriaMarca>>,
  TError,
  CreateCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateCategoriaMarcaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createCategoriaMarca>>,
    CreateCategoriaMarcaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createCategoriaMarca(data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetCategoriaMarcaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<CategoriaMarca>({ url: `/simaveh/CategoriasMarca(${id})`, method: 'GET', params, signal });
};

export const getGetCategoriaMarcaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetCategoriaMarcaParams>,
) => {
  const queryKey = ['simaveh', 'CategoriasMarca(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getCategoriaMarca>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetCategoriaMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetCategoriaMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetCategoriaMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getCategoriaMarca>>> = ({ signal }) =>
    getCategoriaMarca(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getCategoriaMarca>>, TError>;
  };
};

export type GetCategoriaMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof getCategoriaMarca>>>;
export type GetCategoriaMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from CategoriasMarca by key */
export function useGetCategoriaMarca<
  TData = Awaited<ReturnType<typeof getCategoriaMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetCategoriaMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getCategoriaMarca>>, TError>;
} {
  const queryOptions = getGetCategoriaMarcaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getCategoriaMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getCategoriaMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getCategoriaMarca>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a CategoriaMarca existente (todas sus propiedades).
 */
export const replaceCategoriaMarca = (
  id: MaybeRefOrGetter<number>,
  categoriaMarca: MaybeRefOrGetter<CategoriaMarca>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  categoriaMarca = toValue(categoriaMarca);

  return httpClient<void>({
    url: `/simaveh/CategoriasMarca(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: categoriaMarca,
    signal,
  });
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
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceCategoriaMarca>>,
  TError,
  ReplaceCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceCategoriaMarcaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceCategoriaMarca>>,
    ReplaceCategoriaMarcaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceCategoriaMarca(id, data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
export const deleteCategoriaMarca = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/CategoriasMarca(${id})`, method: 'DELETE', signal });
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
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteCategoriaMarca>>,
  TError,
  DeleteCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteCategoriaMarcaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteCategoriaMarca>>,
    DeleteCategoriaMarcaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteCategoriaMarca(id);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
  id: MaybeRefOrGetter<number>,
  categoriaMarca: MaybeRefOrGetter<CategoriaMarca>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  categoriaMarca = toValue(categoriaMarca);

  return httpClient<void>({
    url: `/simaveh/CategoriasMarca(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: categoriaMarca,
    signal,
  });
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
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateCategoriaMarca>>,
  TError,
  UpdateCategoriaMarcaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateCategoriaMarcaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateCategoriaMarca>>,
    UpdateCategoriaMarcaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateCategoriaMarca(id, data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<CategoriasMarcaListMarcasParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<MarcaCollectionResponseResponse>({
    url: `/simaveh/CategoriasMarca(${id})/Marcas`,
    method: 'GET',
    params,
    signal,
  });
};

export const getCategoriasMarcaListMarcasQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<CategoriasMarcaListMarcasParams>,
) => {
  const queryKey = ['simaveh', 'CategoriasMarca(', id, ')', 'Marcas', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getCategoriasMarcaListMarcasQueryOptions = <
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<CategoriasMarcaListMarcasParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getCategoriasMarcaListMarcasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>> = ({ signal }) =>
    categoriasMarcaListMarcas(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError>;
  };
};

export type CategoriasMarcaListMarcasQueryResult = NonNullable<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>>;
export type CategoriasMarcaListMarcasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marcas from CategoriasMarca */
export function useCategoriasMarcaListMarcas<
  TData = Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<CategoriasMarcaListMarcasParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError>;
} {
  const queryOptions = getCategoriasMarcaListMarcasQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof categoriasMarcaListMarcas>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof categoriasMarcaListMarcas>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de CategoriaMarca.
 */
export const categoriasMarcaDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Marcas'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/CategoriasMarca(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getCategoriasMarcaDeleteRefMutationKey = () => ['categoriasMarcaDeleteRef'] as const;

export const getCategoriasMarcaDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
    TError,
    CategoriasMarcaDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
  TError,
  CategoriasMarcaDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getCategoriasMarcaDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof categoriasMarcaDeleteRef>>,
    CategoriasMarcaDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return categoriasMarcaDeleteRef(id, navigationProperty, idRelacionado);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Marcas'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/CategoriasMarca(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getCategoriasMarcaCreateRefMutationKey = () => ['categoriasMarcaCreateRef'] as const;

export const getCategoriasMarcaCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
    TError,
    CategoriasMarcaCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
  TError,
  CategoriasMarcaCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getCategoriasMarcaCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
    CategoriasMarcaCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return categoriasMarcaCreateRef(id, navigationProperty, data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof categoriasMarcaCreateRef>>,
  TError,
  CategoriasMarcaCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getCategoriasMarcaCreateRefMutationOptions(options), queryClient);
};
