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
  ErrorResponse,
  ErroresValidacion,
  GetPaisParams,
  ListPaisParams,
  Pais,
  PaisCollectionResponseResponse,
  PaisesListProvinciasParams,
  ProvinciaCollectionResponseResponse,
  ReferenceCreate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from Paises
 */
export const listPais = (params?: MaybeRefOrGetter<ListPaisParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<PaisCollectionResponseResponse>({ url: `/simaveh/Paises`, method: 'GET', params, signal });
};

export const getListPaisQueryKey = (params?: MaybeRefOrGetter<ListPaisParams>) => {
  const queryKey = ['simaveh', 'Paises', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof listPais>>, ErrorType<void | ErrorResponse>>;
};

export const getListPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof listPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListPaisParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListPaisQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listPais>>> = ({ signal }) => listPais(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listPais>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPais>>, TError> };
};

export type ListPaisQueryResult = NonNullable<Awaited<ReturnType<typeof listPais>>>;
export type ListPaisQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from Paises */
export function useListPais<TData = Awaited<ReturnType<typeof listPais>>, TError = ErrorType<void | ErrorResponse>>(
  params?: MaybeRefOrGetter<ListPaisParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPais>>, TError> } {
  const queryOptions = getListPaisQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listPais>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listPais>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof listPais>>, TError>;

  return query;
}

/**
 * @summary Add new entity to Paises
 */
export const createPais = (pais: MaybeRefOrGetter<Pais>, signal?: AbortSignal) => {
  pais = toValue(pais);

  return httpClient<Pais>({
    url: `/simaveh/Paises`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: pais,
    signal,
  });
};

export const getCreatePaisMutationKey = () => ['createPais'] as const;

export const getCreatePaisMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPais>>, TError, CreatePaisMutationVariables, TContext>;
}): UseMutationOptions<Awaited<ReturnType<typeof createPais>>, TError, CreatePaisMutationVariables, TContext> => {
  const mutationKey = getCreatePaisMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createPais>>, CreatePaisMutationVariables> = (props) => {
    const { data } = props ?? {};

    return createPais(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreatePaisMutationResult = NonNullable<Awaited<ReturnType<typeof createPais>>>;
export type CreatePaisMutationBody = BodyType<Pais>;
export type CreatePaisMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreatePaisMutationVariables = { data: BodyType<Pais> };

/** @summary Add new entity to Paises */
export const useCreatePais = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createPais>>,
      TError,
      CreatePaisMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof createPais>>, TError, CreatePaisMutationVariables, TContext> => {
  return useMutation(getCreatePaisMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from Paises by key
 */
export const getPais = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPaisParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Pais>({ url: `/simaveh/Paises(${id})`, method: 'GET', params, signal });
};

export const getGetPaisQueryKey = (id: MaybeRefOrGetter<number>, params?: MaybeRefOrGetter<GetPaisParams>) => {
  const queryKey = ['simaveh', 'Paises(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getPais>>, ErrorType<void | ErrorResponse>>;
};

export const getGetPaisQueryOptions = <
  TData = Awaited<ReturnType<typeof getPais>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPaisParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetPaisQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPais>>> = ({ signal }) => getPais(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPais>>, TError>;
  };
};

export type GetPaisQueryResult = NonNullable<Awaited<ReturnType<typeof getPais>>>;
export type GetPaisQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from Paises by key */
export function useGetPais<TData = Awaited<ReturnType<typeof getPais>>, TError = ErrorType<void | ErrorResponse>>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetPaisParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPais>>, TError> } {
  const queryOptions = getGetPaisQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getPais>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPais>>, TError> };

  query.queryKey = unref(queryOptions).queryKey as DataTag<QueryKey, Awaited<ReturnType<typeof getPais>>, TError>;

  return query;
}

/**
 * @summary Reemplaza un/a Pais existente (todas sus propiedades).
 */
export const replacePais = (id: MaybeRefOrGetter<number>, pais: MaybeRefOrGetter<Pais>, signal?: AbortSignal) => {
  id = toValue(id);
  pais = toValue(pais);

  return httpClient<void>({
    url: `/simaveh/Paises(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: pais,
    signal,
  });
};

export const getReplacePaisMutationKey = () => ['replacePais'] as const;

export const getReplacePaisMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replacePais>>,
    TError,
    ReplacePaisMutationVariables,
    TContext
  >;
}): UseMutationOptions<Awaited<ReturnType<typeof replacePais>>, TError, ReplacePaisMutationVariables, TContext> => {
  const mutationKey = getReplacePaisMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof replacePais>>, ReplacePaisMutationVariables> = (
    props,
  ) => {
    const { id, data } = props ?? {};

    return replacePais(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplacePaisMutationResult = NonNullable<Awaited<ReturnType<typeof replacePais>>>;
export type ReplacePaisMutationBody = BodyType<Pais>;
export type ReplacePaisMutationError = ErrorType<ErroresValidacion | void>;
export type ReplacePaisMutationVariables = { id: number; data: BodyType<Pais> };

/** @summary Reemplaza un/a Pais existente (todas sus propiedades). */
export const useReplacePais = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replacePais>>,
      TError,
      ReplacePaisMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof replacePais>>, TError, ReplacePaisMutationVariables, TContext> => {
  return useMutation(getReplacePaisMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from Paises
 */
export const deletePais = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/Paises(${id})`, method: 'DELETE', signal });
};

export const getDeletePaisMutationKey = () => ['deletePais'] as const;

export const getDeletePaisMutationOptions = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePais>>, TError, DeletePaisMutationVariables, TContext>;
}): UseMutationOptions<Awaited<ReturnType<typeof deletePais>>, TError, DeletePaisMutationVariables, TContext> => {
  const mutationKey = getDeletePaisMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof deletePais>>, DeletePaisMutationVariables> = (props) => {
    const { id } = props ?? {};

    return deletePais(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeletePaisMutationResult = NonNullable<Awaited<ReturnType<typeof deletePais>>>;

export type DeletePaisMutationError = ErrorType<void | ErrorResponse>;
export type DeletePaisMutationVariables = { id: number };

/** @summary Delete entity from Paises */
export const useDeletePais = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deletePais>>,
      TError,
      DeletePaisMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof deletePais>>, TError, DeletePaisMutationVariables, TContext> => {
  return useMutation(getDeletePaisMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in Paises
 */
export const updatePais = (id: MaybeRefOrGetter<number>, pais: MaybeRefOrGetter<Pais>, signal?: AbortSignal) => {
  id = toValue(id);
  pais = toValue(pais);

  return httpClient<void>({
    url: `/simaveh/Paises(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: pais,
    signal,
  });
};

export const getUpdatePaisMutationKey = () => ['updatePais'] as const;

export const getUpdatePaisMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePais>>, TError, UpdatePaisMutationVariables, TContext>;
}): UseMutationOptions<Awaited<ReturnType<typeof updatePais>>, TError, UpdatePaisMutationVariables, TContext> => {
  const mutationKey = getUpdatePaisMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof updatePais>>, UpdatePaisMutationVariables> = (props) => {
    const { id, data } = props ?? {};

    return updatePais(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdatePaisMutationResult = NonNullable<Awaited<ReturnType<typeof updatePais>>>;
export type UpdatePaisMutationBody = BodyType<Pais>;
export type UpdatePaisMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdatePaisMutationVariables = { id: number; data: BodyType<Pais> };

/** @summary Update entity in Paises */
export const useUpdatePais = <TError = ErrorType<ErroresValidacion | void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updatePais>>,
      TError,
      UpdatePaisMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<Awaited<ReturnType<typeof updatePais>>, TError, UpdatePaisMutationVariables, TContext> => {
  return useMutation(getUpdatePaisMutationOptions(options), queryClient);
};
/**
 * @summary Get Provincias from Paises
 */
export const paisesListProvincias = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PaisesListProvinciasParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ProvinciaCollectionResponseResponse>({
    url: `/simaveh/Paises(${id})/Provincias`,
    method: 'GET',
    params,
    signal,
  });
};

export const getPaisesListProvinciasQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PaisesListProvinciasParams>,
) => {
  const queryKey = ['simaveh', 'Paises(', id, ')', 'Provincias', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof paisesListProvincias>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getPaisesListProvinciasQueryOptions = <
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PaisesListProvinciasParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getPaisesListProvinciasQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof paisesListProvincias>>> = ({ signal }) =>
    paisesListProvincias(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof paisesListProvincias>>, TError>;
  };
};

export type PaisesListProvinciasQueryResult = NonNullable<Awaited<ReturnType<typeof paisesListProvincias>>>;
export type PaisesListProvinciasQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Provincias from Paises */
export function usePaisesListProvincias<
  TData = Awaited<ReturnType<typeof paisesListProvincias>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<PaisesListProvinciasParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof paisesListProvincias>>, TError>;
} {
  const queryOptions = getPaisesListProvinciasQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof paisesListProvincias>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof paisesListProvincias>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof paisesListProvincias>>,
    TError
  >;

  return query;
}

/**
 * @summary Agrega una entidad existente a una coleccion de Pais.
 */
export const paisesCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Provincias'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/Paises(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getPaisesCreateRefMutationKey = () => ['paisesCreateRef'] as const;

export const getPaisesCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof paisesCreateRef>>,
    TError,
    PaisesCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof paisesCreateRef>>,
  TError,
  PaisesCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getPaisesCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof paisesCreateRef>>, PaisesCreateRefMutationVariables> = (
    props,
  ) => {
    const { id, navigationProperty, data } = props ?? {};

    return paisesCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PaisesCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof paisesCreateRef>>>;
export type PaisesCreateRefMutationBody = BodyType<ReferenceCreate>;
export type PaisesCreateRefMutationError = ErrorType<void>;
export type PaisesCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'Provincias';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de Pais. */
export const usePaisesCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof paisesCreateRef>>,
      TError,
      PaisesCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof paisesCreateRef>>,
  TError,
  PaisesCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getPaisesCreateRefMutationOptions(options), queryClient);
};
