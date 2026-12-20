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
  FuenteEnergia,
  FuenteEnergiaCollectionResponseResponse,
  FuentesEnergiaGetMarcaParams,
  FuentesEnergiaListRecomendacionesModeloVehiculoParams,
  GetFuenteEnergiaParams,
  ListFuenteEnergiaParams,
  Marca,
  ModeloVehiculoCollectionResponseResponse,
  ReferenceCreate,
  ReferenceUpdate,
} from '../../model';

import { httpClient } from '../../../http';
import type { ErrorType, BodyType } from '../../../http';

/**
 * @summary Get entities from FuentesEnergia
 */
export const listFuenteEnergia = (params?: MaybeRefOrGetter<ListFuenteEnergiaParams>, signal?: AbortSignal) => {
  params = toValue(params);

  return httpClient<FuenteEnergiaCollectionResponseResponse>({
    url: `/simaveh/FuentesEnergia`,
    method: 'GET',
    params,
    signal,
  });
};

export const getListFuenteEnergiaQueryKey = (params?: MaybeRefOrGetter<ListFuenteEnergiaParams>) => {
  const queryKey = ['simaveh', 'FuentesEnergia', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof listFuenteEnergia>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getListFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListFuenteEnergiaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getListFuenteEnergiaQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listFuenteEnergia>>> = ({ signal }) =>
    listFuenteEnergia(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listFuenteEnergia>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listFuenteEnergia>>, TError> };
};

export type ListFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof listFuenteEnergia>>>;
export type ListFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entities from FuentesEnergia */
export function useListFuenteEnergia<
  TData = Awaited<ReturnType<typeof listFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  params?: MaybeRefOrGetter<ListFuenteEnergiaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listFuenteEnergia>>, TError>;
} {
  const queryOptions = getListFuenteEnergiaQueryOptions(params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof listFuenteEnergia>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof listFuenteEnergia>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof listFuenteEnergia>>,
    TError
  >;

  return query;
}

/**
 * @summary Add new entity to FuentesEnergia
 */
export const createFuenteEnergia = (fuenteEnergia: MaybeRefOrGetter<FuenteEnergia>, signal?: AbortSignal) => {
  fuenteEnergia = toValue(fuenteEnergia);

  return httpClient<FuenteEnergia>({
    url: `/simaveh/FuentesEnergia`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: fuenteEnergia,
    signal,
  });
};

export const getCreateFuenteEnergiaMutationKey = () => ['createFuenteEnergia'] as const;

export const getCreateFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createFuenteEnergia>>,
    TError,
    CreateFuenteEnergiaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createFuenteEnergia>>,
  TError,
  CreateFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getCreateFuenteEnergiaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createFuenteEnergia>>,
    CreateFuenteEnergiaMutationVariables
  > = (props) => {
    const { data } = props ?? {};

    return createFuenteEnergia(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof createFuenteEnergia>>>;
export type CreateFuenteEnergiaMutationBody = BodyType<FuenteEnergia>;
export type CreateFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type CreateFuenteEnergiaMutationVariables = { data: BodyType<FuenteEnergia> };

/** @summary Add new entity to FuentesEnergia */
export const useCreateFuenteEnergia = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof createFuenteEnergia>>,
      TError,
      CreateFuenteEnergiaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof createFuenteEnergia>>,
  TError,
  CreateFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getCreateFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Get entity from FuentesEnergia by key
 */
export const getFuenteEnergia = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetFuenteEnergiaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<FuenteEnergia>({ url: `/simaveh/FuentesEnergia(${id})`, method: 'GET', params, signal });
};

export const getGetFuenteEnergiaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetFuenteEnergiaParams>,
) => {
  const queryKey = ['simaveh', 'FuentesEnergia(', id, ')', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof getFuenteEnergia>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getGetFuenteEnergiaQueryOptions = <
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetFuenteEnergiaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getGetFuenteEnergiaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getFuenteEnergia>>> = ({ signal }) =>
    getFuenteEnergia(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getFuenteEnergia>>, TError>;
  };
};

export type GetFuenteEnergiaQueryResult = NonNullable<Awaited<ReturnType<typeof getFuenteEnergia>>>;
export type GetFuenteEnergiaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get entity from FuentesEnergia by key */
export function useGetFuenteEnergia<
  TData = Awaited<ReturnType<typeof getFuenteEnergia>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<GetFuenteEnergiaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getFuenteEnergia>>, TError>;
} {
  const queryOptions = getGetFuenteEnergiaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof getFuenteEnergia>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getFuenteEnergia>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof getFuenteEnergia>>,
    TError
  >;

  return query;
}

/**
 * @summary Reemplaza un/a FuenteEnergia existente (todas sus propiedades).
 */
export const replaceFuenteEnergia = (
  id: MaybeRefOrGetter<number>,
  fuenteEnergia: MaybeRefOrGetter<FuenteEnergia>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  fuenteEnergia = toValue(fuenteEnergia);

  return httpClient<void>({
    url: `/simaveh/FuentesEnergia(${id})`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: fuenteEnergia,
    signal,
  });
};

export const getReplaceFuenteEnergiaMutationKey = () => ['replaceFuenteEnergia'] as const;

export const getReplaceFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof replaceFuenteEnergia>>,
    TError,
    ReplaceFuenteEnergiaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof replaceFuenteEnergia>>,
  TError,
  ReplaceFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getReplaceFuenteEnergiaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof replaceFuenteEnergia>>,
    ReplaceFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return replaceFuenteEnergia(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type ReplaceFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof replaceFuenteEnergia>>>;
export type ReplaceFuenteEnergiaMutationBody = BodyType<FuenteEnergia>;
export type ReplaceFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void>;
export type ReplaceFuenteEnergiaMutationVariables = { id: number; data: BodyType<FuenteEnergia> };

/** @summary Reemplaza un/a FuenteEnergia existente (todas sus propiedades). */
export const useReplaceFuenteEnergia = <TError = ErrorType<ErroresValidacion | void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof replaceFuenteEnergia>>,
      TError,
      ReplaceFuenteEnergiaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof replaceFuenteEnergia>>,
  TError,
  ReplaceFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getReplaceFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Delete entity from FuentesEnergia
 */
export const deleteFuenteEnergia = (id: MaybeRefOrGetter<number>, signal?: AbortSignal) => {
  id = toValue(id);

  return httpClient<void>({ url: `/simaveh/FuentesEnergia(${id})`, method: 'DELETE', signal });
};

export const getDeleteFuenteEnergiaMutationKey = () => ['deleteFuenteEnergia'] as const;

export const getDeleteFuenteEnergiaMutationOptions = <
  TError = ErrorType<void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteFuenteEnergia>>,
    TError,
    DeleteFuenteEnergiaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteFuenteEnergia>>,
  TError,
  DeleteFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getDeleteFuenteEnergiaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteFuenteEnergia>>,
    DeleteFuenteEnergiaMutationVariables
  > = (props) => {
    const { id } = props ?? {};

    return deleteFuenteEnergia(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof deleteFuenteEnergia>>>;

export type DeleteFuenteEnergiaMutationError = ErrorType<void | ErrorResponse>;
export type DeleteFuenteEnergiaMutationVariables = { id: number };

/** @summary Delete entity from FuentesEnergia */
export const useDeleteFuenteEnergia = <TError = ErrorType<void | ErrorResponse>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteFuenteEnergia>>,
      TError,
      DeleteFuenteEnergiaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof deleteFuenteEnergia>>,
  TError,
  DeleteFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getDeleteFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Update entity in FuentesEnergia
 */
export const updateFuenteEnergia = (
  id: MaybeRefOrGetter<number>,
  fuenteEnergia: MaybeRefOrGetter<FuenteEnergia>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  fuenteEnergia = toValue(fuenteEnergia);

  return httpClient<void>({
    url: `/simaveh/FuentesEnergia(${id})`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    data: fuenteEnergia,
    signal,
  });
};

export const getUpdateFuenteEnergiaMutationKey = () => ['updateFuenteEnergia'] as const;

export const getUpdateFuenteEnergiaMutationOptions = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateFuenteEnergia>>,
    TError,
    UpdateFuenteEnergiaMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateFuenteEnergia>>,
  TError,
  UpdateFuenteEnergiaMutationVariables,
  TContext
> => {
  const mutationKey = getUpdateFuenteEnergiaMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateFuenteEnergia>>,
    UpdateFuenteEnergiaMutationVariables
  > = (props) => {
    const { id, data } = props ?? {};

    return updateFuenteEnergia(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateFuenteEnergiaMutationResult = NonNullable<Awaited<ReturnType<typeof updateFuenteEnergia>>>;
export type UpdateFuenteEnergiaMutationBody = BodyType<FuenteEnergia>;
export type UpdateFuenteEnergiaMutationError = ErrorType<ErroresValidacion | void | ErrorResponse>;
export type UpdateFuenteEnergiaMutationVariables = { id: number; data: BodyType<FuenteEnergia> };

/** @summary Update entity in FuentesEnergia */
export const useUpdateFuenteEnergia = <
  TError = ErrorType<ErroresValidacion | void | ErrorResponse>,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof updateFuenteEnergia>>,
      TError,
      UpdateFuenteEnergiaMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof updateFuenteEnergia>>,
  TError,
  UpdateFuenteEnergiaMutationVariables,
  TContext
> => {
  return useMutation(getUpdateFuenteEnergiaMutationOptions(options), queryClient);
};
/**
 * @summary Get Marca from FuentesEnergia
 */
export const fuentesEnergiaGetMarca = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<FuentesEnergiaGetMarcaParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<Marca>({ url: `/simaveh/FuentesEnergia(${id})/Marca`, method: 'GET', params, signal });
};

export const getFuentesEnergiaGetMarcaQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<FuentesEnergiaGetMarcaParams>,
) => {
  const queryKey = ['simaveh', 'FuentesEnergia(', id, ')', 'Marca', ...(params ? [params] : [])] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getFuentesEnergiaGetMarcaQueryOptions = <
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<FuentesEnergiaGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>> },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getFuentesEnergiaGetMarcaQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>> = ({ signal }) =>
    fuentesEnergiaGetMarca(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError>;
  };
};

export type FuentesEnergiaGetMarcaQueryResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>>;
export type FuentesEnergiaGetMarcaQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get Marca from FuentesEnergia */
export function useFuentesEnergiaGetMarca<
  TData = Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<FuentesEnergiaGetMarcaParams>,
  options?: { query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>> },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError>;
} {
  const queryOptions = getFuentesEnergiaGetMarcaQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError, TData>,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof fuentesEnergiaGetMarca>>,
    TError
  >;

  return query;
}

/**
 * @summary Get RecomendacionesModeloVehiculo from FuentesEnergia
 */
export const fuentesEnergiaListRecomendacionesModeloVehiculo = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<FuentesEnergiaListRecomendacionesModeloVehiculoParams>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  params = toValue(params);

  return httpClient<ModeloVehiculoCollectionResponseResponse>({
    url: `/simaveh/FuentesEnergia(${id})/RecomendacionesModeloVehiculo`,
    method: 'GET',
    params,
    signal,
  });
};

export const getFuentesEnergiaListRecomendacionesModeloVehiculoQueryKey = (
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<FuentesEnergiaListRecomendacionesModeloVehiculoParams>,
) => {
  const queryKey = [
    'simaveh',
    'FuentesEnergia(',
    id,
    ')',
    'RecomendacionesModeloVehiculo',
    ...(params ? [params] : []),
  ] as const;
  return queryKey as DataTag<
    typeof queryKey,
    Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
    ErrorType<void | ErrorResponse>
  >;
};

export const getFuentesEnergiaListRecomendacionesModeloVehiculoQueryOptions = <
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<FuentesEnergiaListRecomendacionesModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = getFuentesEnergiaListRecomendacionesModeloVehiculoQueryKey(id, params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>> = ({
    signal,
  }) => fuentesEnergiaListRecomendacionesModeloVehiculo(id, params, signal);

  return {
    queryKey,
    queryFn,
    enabled: computed(() => toValue(id) !== null && toValue(id) !== undefined),
    ...queryOptions,
  } as UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError>;
  };
};

export type FuentesEnergiaListRecomendacionesModeloVehiculoQueryResult = NonNullable<
  Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>
>;
export type FuentesEnergiaListRecomendacionesModeloVehiculoQueryError = ErrorType<void | ErrorResponse>;

/** @summary Get RecomendacionesModeloVehiculo from FuentesEnergia */
export function useFuentesEnergiaListRecomendacionesModeloVehiculo<
  TData = Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
  TError = ErrorType<void | ErrorResponse>,
>(
  id: MaybeRefOrGetter<number>,
  params?: MaybeRefOrGetter<FuentesEnergiaListRecomendacionesModeloVehiculoParams>,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryReturnType<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError>;
} {
  const queryOptions = getFuentesEnergiaListRecomendacionesModeloVehiculoQueryOptions(id, params, options);

  const query = useQuery(
    queryOptions as UseQueryOptions<
      Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
      TError,
      TData
    >,
    queryClient,
  ) as UseQueryReturnType<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>, TError>;
  };

  query.queryKey = unref(queryOptions).queryKey as DataTag<
    QueryKey,
    Awaited<ReturnType<typeof fuentesEnergiaListRecomendacionesModeloVehiculo>>,
    TError
  >;

  return query;
}

/**
 * @summary Quita una entidad relacionada de una coleccion de FuenteEnergia.
 */
export const fuentesEnergiaDeleteRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'RecomendacionesModeloVehiculo'>,
  idRelacionado: MaybeRefOrGetter<string>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  idRelacionado = toValue(idRelacionado);

  return httpClient<void>({
    url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}(${idRelacionado})/$ref`,
    method: 'DELETE',
    signal,
  });
};

export const getFuentesEnergiaDeleteRefMutationKey = () => ['fuentesEnergiaDeleteRef'] as const;

export const getFuentesEnergiaDeleteRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
    TError,
    FuentesEnergiaDeleteRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
  TError,
  FuentesEnergiaDeleteRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaDeleteRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
    FuentesEnergiaDeleteRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, idRelacionado } = props ?? {};

    return fuentesEnergiaDeleteRef(id, navigationProperty, idRelacionado);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaDeleteRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>>;

export type FuentesEnergiaDeleteRefMutationError = ErrorType<void>;
export type FuentesEnergiaDeleteRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  idRelacionado: string;
};

/** @summary Quita una entidad relacionada de una coleccion de FuenteEnergia. */
export const useFuentesEnergiaDeleteRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
      TError,
      FuentesEnergiaDeleteRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof fuentesEnergiaDeleteRef>>,
  TError,
  FuentesEnergiaDeleteRefMutationVariables,
  TContext
> => {
  return useMutation(getFuentesEnergiaDeleteRefMutationOptions(options), queryClient);
};
/**
 * @summary Cambia la entidad relacionada de una navegacion simple de FuenteEnergia.
 */
export const fuentesEnergiaUpdateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'Marca' | 'TipoFuenteEnergia'>,
  referenceUpdate: MaybeRefOrGetter<ReferenceUpdate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceUpdate = toValue(referenceUpdate);

  return httpClient<void>({
    url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}/$ref`,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    data: referenceUpdate,
    signal,
  });
};

export const getFuentesEnergiaUpdateRefMutationKey = () => ['fuentesEnergiaUpdateRef'] as const;

export const getFuentesEnergiaUpdateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
    TError,
    FuentesEnergiaUpdateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
  TError,
  FuentesEnergiaUpdateRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaUpdateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
    FuentesEnergiaUpdateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return fuentesEnergiaUpdateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaUpdateRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>>;
export type FuentesEnergiaUpdateRefMutationBody = BodyType<ReferenceUpdate>;
export type FuentesEnergiaUpdateRefMutationError = ErrorType<void>;
export type FuentesEnergiaUpdateRefMutationVariables = {
  id: number;
  navigationProperty: 'Marca' | 'TipoFuenteEnergia';
  data: BodyType<ReferenceUpdate>;
};

/** @summary Cambia la entidad relacionada de una navegacion simple de FuenteEnergia. */
export const useFuentesEnergiaUpdateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
      TError,
      FuentesEnergiaUpdateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof fuentesEnergiaUpdateRef>>,
  TError,
  FuentesEnergiaUpdateRefMutationVariables,
  TContext
> => {
  return useMutation(getFuentesEnergiaUpdateRefMutationOptions(options), queryClient);
};
/**
 * @summary Agrega una entidad existente a una coleccion de FuenteEnergia.
 */
export const fuentesEnergiaCreateRef = (
  id: MaybeRefOrGetter<number>,
  navigationProperty: MaybeRefOrGetter<'RecomendacionesModeloVehiculo'>,
  referenceCreate: MaybeRefOrGetter<ReferenceCreate>,
  signal?: AbortSignal,
) => {
  id = toValue(id);
  navigationProperty = toValue(navigationProperty);
  referenceCreate = toValue(referenceCreate);

  return httpClient<void>({
    url: `/simaveh/FuentesEnergia(${id})/${navigationProperty}/$ref`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    data: referenceCreate,
    signal,
  });
};

export const getFuentesEnergiaCreateRefMutationKey = () => ['fuentesEnergiaCreateRef'] as const;

export const getFuentesEnergiaCreateRefMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
    TError,
    FuentesEnergiaCreateRefMutationVariables,
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
  TError,
  FuentesEnergiaCreateRefMutationVariables,
  TContext
> => {
  const mutationKey = getFuentesEnergiaCreateRefMutationKey();
  const { mutation: mutationOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
    FuentesEnergiaCreateRefMutationVariables
  > = (props) => {
    const { id, navigationProperty, data } = props ?? {};

    return fuentesEnergiaCreateRef(id, navigationProperty, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type FuentesEnergiaCreateRefMutationResult = NonNullable<Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>>;
export type FuentesEnergiaCreateRefMutationBody = BodyType<ReferenceCreate>;
export type FuentesEnergiaCreateRefMutationError = ErrorType<void>;
export type FuentesEnergiaCreateRefMutationVariables = {
  id: number;
  navigationProperty: 'RecomendacionesModeloVehiculo';
  data: BodyType<ReferenceCreate>;
};

/** @summary Agrega una entidad existente a una coleccion de FuenteEnergia. */
export const useFuentesEnergiaCreateRef = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
      TError,
      FuentesEnergiaCreateRefMutationVariables,
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationReturnType<
  Awaited<ReturnType<typeof fuentesEnergiaCreateRef>>,
  TError,
  FuentesEnergiaCreateRefMutationVariables,
  TContext
> => {
  return useMutation(getFuentesEnergiaCreateRefMutationOptions(options), queryClient);
};
