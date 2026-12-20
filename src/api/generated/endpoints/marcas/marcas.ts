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

/**
 * @summary Get entities from Marcas
 */
export const listMarca = (params?: MaybeRefOrGetter<ListMarcaParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<MarcaCollectionResponseResponse>({ url: `/simaveh/Marcas`, method: 'GET', params, signal });
};

export const getListMarcaQueryKey = (params?: MaybeRefOrGetter<ListMarcaParams>) => {
  const queryKey = ['simaveh', 'Marcas', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listMarca>>, ErrorType<void | ErrorResponse>>;
};

export const getListMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof listMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListMarcaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listMarca>>> = ({ signal }) => listMarca(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listMarca>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMarca>>, TError> };
};

export type ListMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof listMarca>>>;
export type ListMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Marcas */
export function useListMarca<TData = Awaited<ReturnType<typeof listMarca>>, TError = ErrorType<void | ErrorResponse>>(
  params?: MaybeRefOrGetter<ListMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMarca>>, TError> } {
  const queryOptions = getListMarcaQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listMarca>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Marcas
 */
export const createMarca = (marca: MaybeRefOrGetter<Marca>, signal?: AbortSignal) => {
  marca = toValue(marca);

  return httpClient<Marca>({
    url: `/simaveh/Marcas`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: marca,
    signal,
  });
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
}): UseMutationOptions<Awaited<ReturnType<typeof createMarca>>, TError, CreateMarcaMutationVariables, TContext> => {
  const mutationKey = getCreateMarcaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createMarca>>, CreateMarcaMutationVariables> = (
    props,
  ) => {
    const { data } = props ?? {};

    return createMarca(data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof createMarca>>, TError, CreateMarcaMutationVariables, TContext> => {
  return useMutation(getCreateMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Marcas by key
 */
export const getMarca = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetMarcaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Marca>({ url: `/simaveh/Marcas(${id})`, method: 'GET', params, signal });
};

export const getGetMarcaQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetMarcaParams>) => {
  const queryKey = ['simaveh', 'Marcas(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getMarca>>, ErrorType<void | ErrorResponse>>;
};

export const getGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof getMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getMarca>>> = ({ signal }) => getMarca(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMarca>>, TError>;
  };
};

export type GetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof getMarca>>>;
export type GetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Marcas by key */
export function useGetMarca<TData = Awaited<ReturnType<typeof getMarca>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMarca>>, TError> } {
  const queryOptions = getGetMarcaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getMarca>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Marca existente (todas sus propiedades).
 */
export const replaceMarca = (id: MaybeRefOrGetter<number>, marca: MaybeRefOrGetter<Marca>, signal?: AbortSignal) => {
  id = toValue(id);
  marca = toValue(marca);

  return httpClient<void>({
    url: `/simaveh/Marcas(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: marca,
    signal,
  });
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
}): UseMutationOptions<Awaited<ReturnType<typeof replaceMarca>>, TError, ReplaceMarcaMutationVariables, TContext> => {
  const mutationKey = getReplaceMarcaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replaceMarca>>, ReplaceMarcaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replaceMarca(id, data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof replaceMarca>>, TError, ReplaceMarcaMutationVariables, TContext> => {
  return useMutation(getReplaceMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Marcas
 */
export const deleteMarca = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Marcas(${id})`, method: 'DELETE', signal });
};

export const getDeleteMarcaMutationKey = () => ['deleteMarca'] as const;

export const getDeleteMarcaMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteMarca>>,
    TError,
    DeleteMarcaMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof deleteMarca>>, TError, DeleteMarcaMutationVariables, TContext> => {
  const mutationKey = getDeleteMarcaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deleteMarca>>, DeleteMarcaMutationVariables> = (
    props,
  ) => {
    const { id } = props ?? {};

    return deleteMarca(id);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof deleteMarca>>, TError, DeleteMarcaMutationVariables, TContext> => {
  return useMutation(getDeleteMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Marcas
 */
export const updateMarca = (id: MaybeRefOrGetter<number>, marca: MaybeRefOrGetter<Marca>, signal?: AbortSignal) => {
  id = toValue(id);
  marca = toValue(marca);

  return httpClient<void>({
    url: `/simaveh/Marcas(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: marca,
    signal,
  });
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
}): UseMutationOptions<Awaited<ReturnType<typeof updateMarca>>, TError, UpdateMarcaMutationVariables, TContext> => {
  const mutationKey = getUpdateMarcaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updateMarca>>, UpdateMarcaMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return updateMarca(id, data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof updateMarca>>, TError, UpdateMarcaMutationVariables, TContext> => {
  return useMutation(getUpdateMarcaMutationOptions(options), queryClient);
};
/**
 * @summary Get Categorias from Marcas
 */
export const marcasListCategorias = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MarcasListCategoriasParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<CategoriaMarcaCollectionResponseResponse>({
    url: `/simaveh/Marcas(${id})/Categorias`,
    method: 'GET',
    params,
    signal,
  });
};

export const getMarcasListCategoriasQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MarcasListCategoriasParams>,
) => {
  const queryKey = ['simaveh', 'Marcas(', id, ')', 'Categorias', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof marcasListCategorias>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getMarcasListCategoriasQueryOptions = <
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MarcasListCategoriasParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getMarcasListCategoriasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof marcasListCategorias>>> = ({ signal }) =>
    marcasListCategorias(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof marcasListCategorias>>, TError>;
  };
};

export type MarcasListCategoriasQueryResult = NonNullable<Awaited<ReturnType<typeof marcasListCategorias>>>;
export type MarcasListCategoriasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Categorias from Marcas */
export function useMarcasListCategorias<
  TData = Awaited<ReturnType<typeof marcasListCategorias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<MarcasListCategoriasParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof marcasListCategorias>>, TError>;
} {
  const queryOptions = getMarcasListCategoriasQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof marcasListCategorias>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof marcasListCategorias>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof marcasListCategorias>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de Marca.
 */
export const marcasDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Categorias'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/Marcas(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getMarcasDeleteRefMutationKey = () => ['marcasDeleteRef'] as const;

export const getMarcasDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof marcasDeleteRef>>,
    TError,
    MarcasDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof marcasDeleteRef>>,
  TError,
  MarcasDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getMarcasDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof marcasDeleteRef>>, MarcasDeleteRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return marcasDeleteRef(id, navigationProperty, idRelacionado);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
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
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Categorias'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Marcas(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getMarcasCreateRefMutationKey = () => ['marcasCreateRef'] as const;

export const getMarcasCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof marcasCreateRef>>,
    TError,
    MarcasCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof marcasCreateRef>>,
  TError,
  MarcasCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getMarcasCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof marcasCreateRef>>, MarcasCreateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return marcasCreateRef(id, navigationProperty, data);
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
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof marcasCreateRef>>,
  TError,
  MarcasCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getMarcasCreateRefMutationOptions(options), queryClient);
};
